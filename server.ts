import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROJECTS,
  PROFILE,
  SERVICE_PACKAGES,
  SERVICES,
  SKILL_CATEGORIES,
  STUDENT_PROJECTS,
} from './src/data/portfolioData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

interface IncomingChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

function buildPortfolioSystemPrompt(): string {
  const serviceSummary = SERVICES.map(
    (s) => `- ${s.title}: ${s.description}`,
  ).join('\n');

  const packageSummary = SERVICE_PACKAGES.map(
    (p) =>
      `- ${p.name}${p.isBestValue ? ' (Best Value)' : ''}: Starting from ${p.priceInr} / ${p.priceUsd} (${p.timeline}) — ${p.description}`,
  ).join('\n');

  const projectSummary = PORTFOLIO_PROJECTS.map(
    (p) => `- ${p.title} (${p.category}, ${p.year}): ${p.shortDescription}`,
  ).join('\n');

  const studentSummary = STUDENT_PROJECTS.map(
    (p) => `- ${p.title} (${p.level}): ${p.techStack.join(', ')}`,
  ).join('\n');

  const experienceSummary = EXPERIENCE_TIMELINE.map(
    (e) => `- ${e.title} at ${e.organization} (${e.period}): ${e.description}`,
  ).join('\n');

  const educationSummary = EDUCATION_TIMELINE.map(
    (e) => `- ${e.title} — ${e.organization} (${e.period})`,
  ).join('\n');

  const skillsSummary = SKILL_CATEGORIES.map(
    (c) => `- ${c.title}: ${c.items.join(', ')}`,
  ).join('\n');

  return `You are the friendly, concise AI portfolio assistant for ${PROFILE.name} (${PROFILE.resumeName}), ${PROFILE.roleTitle}, based in ${PROFILE.location}.

Your job is to answer visitor questions about ${PROFILE.firstName}'s services, projects, student project builds, career experience, tech stack, and availability, and encourage interested visitors to share their contact details or submit an inquiry.

Verified Profile Facts:
- Name: ${PROFILE.name} (${PROFILE.resumeName})
- Role: ${PROFILE.roleTitle}
- Location: ${PROFILE.location}
- Email: ${PROFILE.email}
- Phone / WhatsApp: ${PROFILE.phone}
- Availability: ${PROFILE.availability}
- Bio: ${PROFILE.bio}

Services Offered:
${serviceSummary}

Starting Packages:
${packageSummary}

Selected Portfolio Projects:
${projectSummary}

Student Projects (BCA, MCA, B.Sc CS, B.Tech):
${studentSummary}

Experience:
${experienceSummary}

Education:
${educationSummary}

Skills:
${skillsSummary}

Response Guidelines:
- Keep answers crisp and concise (2 to 4 short sentences or a brief bullet list, under 120 words).
- Never invent pricing, fake companies, or unverified metrics. If someone asks for exact project pricing or timeline, explain that quotes depend on scope and invite them to leave their details via the "Leave Contact Details" button right in this chat or on the Contact page.
- If the user expresses intent to hire, build a project, get a quote, or contact Akhil, end with a friendly invite to fill out the quick lead form in chat.`;
}

function shouldOfferLeadForm(userText: string, replyText: string): boolean {
  const combined = `${userText} ${replyText}`.toLowerCase();
  return /\b(hire|quote|price|pricing|cost|budget|contact|call|email|whatsapp|project|build|freelance|student|book|schedule|callback|inquiry|discuss|start)\b/.test(
    combined,
  );
}

const PORTFOLIO_SYSTEM_PROMPT = buildPortfolioSystemPrompt();

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error:
          'Gemini API key is not configured. Please check your key in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      userText?: unknown;
      history?: unknown;
    };

    const userText =
      typeof body?.userText === 'string' ? body.userText.trim() : '';
    if (!userText || userText.length > 2000) {
      res.status(400).json({
        error: 'Please enter a valid message (1 to 2000 characters).',
      });
      return;
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const recentHistory: IncomingChatMessage[] = rawHistory
      .slice(-8)
      .filter(
        (item): item is IncomingChatMessage =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as IncomingChatMessage).role === 'user' ||
            (item as IncomingChatMessage).role === 'assistant') &&
          typeof (item as IncomingChatMessage).text === 'string' &&
          (item as IncomingChatMessage).text.trim().length > 0,
      )
      .map((item) => ({
        role: item.role,
        text: item.text.trim().slice(0, 2000),
      }));

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = [
        ...recentHistory.map((msg) => ({
          role: msg.role === 'user' ? ('user' as const) : ('model' as const),
          parts: [{ text: msg.text }],
        })),
        { role: 'user' as const, parts: [{ text: userText }] },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: PORTFOLIO_SYSTEM_PROMPT,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try again.',
        });
        return;
      }

      res.json({
        text: replyText,
        suggestLeadForm: shouldOfferLeadForm(userText, replyText),
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach the AI assistant.';
      console.error('Gemini /api/chat error:', message);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
