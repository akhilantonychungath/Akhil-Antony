import { GoogleGenAI } from '@google/genai';
import {
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROJECTS,
  PROFILE,
  SERVICES,
  SKILL_CATEGORIES,
  STUDENT_PROJECTS,
} from '../data/portfolioData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
  suggestLeadForm?: boolean;
}

export interface ChatbotReply {
  text: string;
  suggestLeadForm: boolean;
  mode: 'gemini' | 'portfolio_assistant';
}

function buildPortfolioSystemPrompt(): string {
  const serviceSummary = SERVICES.map(
    (s) => `- ${s.title}: ${s.description}`,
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
- Keep answers crisp (2–4 sentences or short bullet points).
- Never invent pricing, fake companies, or unverified metrics. If someone asks for exact project pricing or timeline, explain that quotes depend on scope and invite them to leave their details via the "Leave Contact Details" button right in this chat or on the Contact page.
- If the user expresses intent to hire, build a project, get a quote, or contact Akhil, end with a friendly invite to fill out the quick lead form in chat.`;
}

function shouldOfferLeadForm(userText: string, replyText: string): boolean {
  const combined = `${userText} ${replyText}`.toLowerCase();
  return /\b(hire|quote|price|pricing|cost|budget|contact|call|email|whatsapp|project|build|freelance|student|book|schedule|callback|inquiry|discuss|start)\b/.test(
    combined,
  );
}

function generateLocalPortfolioReply(userText: string): ChatbotReply {
  const q = userText.toLowerCase();

  if (/\b(hi|hello|hey|good\s*(morning|afternoon|evening)|namaste)\b/.test(q)) {
    return {
      text: `Hi! I'm ${PROFILE.firstName}'s portfolio assistant. Ask me about his React & Next.js development services, student projects, experience at io-market.com, or click "Leave Details" to send an inquiry directly to ${PROFILE.firstName}.`,
      suggestLeadForm: false,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(student|mca|bca|b\.?tech|college|final\s*year|academic|viva)\b/.test(q)) {
    return {
      text: `${PROFILE.firstName} builds complete academic web applications and UI/UX prototypes for BCA, MCA, B.Sc CS, and B.Tech mini & final-year projects (e.g., UniSync Campus ERP, LearnSphere LMS, ExamPulse, HostelSync). Clean code and demo/viva readiness are included—would you like to share your project topic and deadline?`,
      suggestLeadForm: true,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(service|offer|what\s+do\s+you\s+do|website|web\s*app|shopify|ecommerce|e-commerce|portfolio)\b/.test(q)) {
    return {
      text: `${PROFILE.firstName} specializes in:\n• Web Apps (React.js, Next.js, TypeScript, Angular)\n• Commercial & Business Websites\n• Web Page Designing (Figma, Tailwind CSS, WordPress, Webflow)\n• Portfolio Websites & E-Commerce / Shopify storefronts\n• Academic Student Projects\nWant to discuss a project or get an estimate?`,
      suggestLeadForm: true,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(price|pricing|cost|rate|budget|quote|charge|fee)\b/.test(q)) {
    return {
      text: `Project pricing depends on scope, timeline, and features (e.g., student project vs. custom React web app or Shopify store). Share your requirements using the quick inquiry form below and ${PROFILE.firstName} will reply within 24 hours.`,
      suggestLeadForm: true,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(skill|stack|tech|react|next|typescript|angular|firebase|figma|ai|node|sql)\b/.test(q)) {
    return {
      text: `${PROFILE.firstName}'s core stack includes React.js, Next.js, TypeScript, Angular, Tailwind CSS, Redux/Zustand, Figma, Firebase, Node.js/Express, C# (.NET), and PostgreSQL/SQL—plus AI-assisted workflows (Claude, Google Antigravity, AI Studio, Cursor).`,
      suggestLeadForm: false,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(experience|work|job|resume|cv|education|mca|degree|company|io-market|background)\b/.test(q)) {
    return {
      text: `${PROFILE.firstName} has 6+ years in Frontend & UI/UX and 3+ years of freelance web development. He works as a Software Engineer at io-market.com (Nov 2021–Present), previously worked at nexuseventsindia.com and up2branding.com, and holds an MCA & BCA from Bharathiar University.`,
      suggestLeadForm: false,
      mode: 'portfolio_assistant',
    };
  }

  if (/\b(contact|phone|email|whatsapp|call|reach|location|where|hire|talk)\b/.test(q)) {
    return {
      text: `You can reach ${PROFILE.name} at ${PROFILE.email} or ${PROFILE.phone} (WhatsApp & Call), based in ${PROFILE.location}. Or drop your details right here in chat and it will be sent straight to ${PROFILE.firstName}'s Leads dashboard!`,
      suggestLeadForm: true,
      mode: 'portfolio_assistant',
    };
  }

  return {
    text: `${PROFILE.name} is a ${PROFILE.roleTitle} with 6+ years in frontend & UI/UX (React, Next.js, TypeScript, Figma, Shopify, and Student Projects). Ask about his services, projects, or tech stack—or click "Leave Details" to send a direct inquiry!`,
    suggestLeadForm: shouldOfferLeadForm(userText, ''),
    mode: 'portfolio_assistant',
  };
}

export async function askPortfolioAssistant(
  history: ChatMessage[],
  userText: string,
): Promise<ChatbotReply> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return generateLocalPortfolioReply(userText);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const recentHistory = history.slice(-8).map((msg) => ({
      role: msg.role === 'user' ? ('user' as const) : ('model' as const),
      parts: [{ text: msg.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...recentHistory,
        { role: 'user', parts: [{ text: userText }] },
      ],
      config: {
        systemInstruction: buildPortfolioSystemPrompt(),
        temperature: 0.5,
        maxOutputTokens: 350,
      },
    });

    const replyText = response.text?.trim();
    if (!replyText) {
      return generateLocalPortfolioReply(userText);
    }

    return {
      text: replyText,
      suggestLeadForm: shouldOfferLeadForm(userText, replyText),
      mode: 'gemini',
    };
  } catch {
    return generateLocalPortfolioReply(userText);
  }
}
