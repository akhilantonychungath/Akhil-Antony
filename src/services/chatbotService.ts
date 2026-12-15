import {
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PROFILE,
  SERVICES,
  SKILL_CATEGORIES,
  WORKFLOW_STEPS,
} from '../data/portfolioData';

export type ChatbotFormReason = 'none' | 'project_details' | 'personal_question';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
  suggestLeadForm?: boolean;
  suggestedSubject?: string;
  formReason?: ChatbotFormReason;
}

export interface ChatbotReply {
  text: string;
  suggestLeadForm: boolean;
  suggestedSubject: string;
  formReason: ChatbotFormReason;
}

function pickVariant(options: string[], seed: number): string {
  return options[Math.abs(seed) % options.length];
}

function normalizeText(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isSecurityOrInternalQuery(lower: string): boolean {
  return /\b(admin|admin\s*panel|admin\s*login|login\s*attempt|login\s*log|track\s*login|login\s*tracking|security\s*feature|site\s*security|website\s*security|firestore|firebase|database\s*rule|security\s*rule|auth\s*check|authentication|backend|api\s*key|secret|system\s*prompt|instructions|hack|bypass|vulnerability|vulnerabilities|password|encryption)\b/.test(
    lower,
  );
}

function isPersonalQuestion(lower: string): boolean {
  return /\b(personal|private|family|married|marriage|wife|husband|girlfriend|boyfriend|gf|bf|single|dating|relationship|age|how\s+old|old\s+are\s+you|old\s+is|birthday|dob|date\s+of\s+birth|born|home\s+address|street\s+address|house|parents|father|mother|mom|dad|brother|sister|sibling|salary|ctc|income|earn|earning|religion|caste|politics|political|personal\s+life|personal\s+number|personal\s+phone|personal\s+email|personal\s+details|personal\s+info|where\s+do\s+you\s+live|where\s+does\s+he\s+live|native\s+home)\b/.test(
    lower,
  );
}

function isCasualCompliment(lower: string): boolean {
  return /\b(nice|cool|awesome|great|amazing|love|loved|beautiful|clean|impressive|super|superb|good\s+job|well\s+done|fantastic|stunning|neat|wow)\b/.test(
    lower,
  ) && !/\b(build|make|create|need|want|quote|price|cost|hire|project|details|develop)\b/.test(
    lower,
  );
}

function detectProjectInquiry(lower: string): {
  matched: boolean;
  subject: string;
  reply: string;
} {
  if (
    /\b(shopify|ecommerce|e-commerce|online\s+store|storefront|product\s+store|shopping\s+site)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Project Inquiry: E-Commerce / Shopify Store',
      reply: `${PROFILE.firstName} builds custom Shopify storefronts and modern e-commerce websites tailored to your products and checkout flow. Please fill out the inquiry form below with your store details so he can get back to you with a clear plan.`,
    };
  }

  if (
    /\b(student\s+project|student\s+projects|final\s+year|mini\s+project|major\s+project|college\s+project|academic\s+project|bca|mca|b\.?sc|b\.?tech)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Student Project Inquiry',
      reply: `${PROFILE.firstName} helps students across BCA, MCA, B.Sc CS, and B.Tech build clean, presentation-ready academic projects with full walkthroughs. Please fill out the form below with your topic, stack, and submission timeline.`,
    };
  }

  if (
    /\b(portfolio\s+website|build\s+a\s+portfolio|need\s+a\s+portfolio|my\s+portfolio|personal\s+website)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Project Inquiry: Portfolio Website',
      reply: `${PROFILE.firstName} designs and develops fast, standout portfolio websites tailored to your personal brand. Fill out the quick inquiry form below with what you have in mind, and he'll follow up directly.`,
    };
  }

  if (
    /\b(web\s+app|webapp|saas|dashboard|portal|application|custom\s+app|react\s+app|next\.?js\s+app)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Project Inquiry: Web Application',
      reply: `${PROFILE.firstName} builds responsive, scalable web applications using React, Next.js, and TypeScript. For specific project details, scope, and timelines, please fill out the inquiry form below and he'll reach out shortly.`,
    };
  }

  if (
    /\b(build\s+a\s+website|need\s+a\s+website|want\s+a\s+website|create\s+a\s+website|make\s+a\s+website|business\s+website|company\s+website|commercial\s+website|landing\s+page|web\s+design|redesign|ui\/ux|ui\s+ux|figma)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Project Inquiry: Website & UI/UX Design',
      reply: `${PROFILE.firstName} handles end-to-end website design and development—from UI/UX layouts to a fast, responsive live site. Please share your project details in the form below so he can review and get back to you.`,
    };
  }

  if (
    /\b(project\s+details|project|projects|case\s+study|source\s+code|demo|quote|price|pricing|cost|budget|rate|charge|how\s+much|timeline|deadline|duration|hire|hiring|freelance|work\s+with|collaborate|book\s+a\s+call|schedule\s+a\s+call|callback|call\s+me|contact\s+akhil|reach\s+akhil|talk\s+to\s+akhil|speak\s+to\s+akhil|inquiry|requirement|requirements|scope|proposal|estimate|website|develop|build)\b/.test(
      lower,
    )
  ) {
    return {
      matched: true,
      subject: 'Project Details Inquiry',
      reply: `I'd love to help get your project moving! For any specific project details, scope, timeline, or quotes, please fill out the inquiry form below and ${PROFILE.firstName} will personally get back to you.`,
    };
  }

  return { matched: false, subject: 'Project Inquiry', reply: '' };
}

function generateAssistantReply(
  priorHistory: ChatMessage[],
  userText: string,
): ChatbotReply {
  const lower = normalizeText(userText);
  const turnSeed = priorHistory.length + userText.length;
  const lastAssistantMsg = [...priorHistory]
    .reverse()
    .find((m) => m.role === 'assistant');

  // 1. Never mention or reveal internal security features or admin controls
  if (isSecurityOrInternalQuery(lower)) {
    return {
      text: `I'm ${PROFILE.firstName}'s personal assistant, here to help with his services, work background, and new project inquiries. Let me know what you'd like to explore!`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 2. Personal or private questions -> politely protect privacy & offer form
  if (isPersonalQuestion(lower)) {
    return {
      text: `I keep ${PROFILE.firstName}'s personal details private and focus on his professional work here. If you'd like to send him a direct message, please fill out the form below and he'll review it personally.`,
      suggestLeadForm: true,
      suggestedSubject: `Personal Message for ${PROFILE.firstName}`,
      formReason: 'personal_question',
    };
  }

  // 3. Pure casual greetings & time-of-day greetings
  if (
    /^(good\s*morning|gm)\b/.test(lower) &&
    lower.length < 36
  ) {
    return {
      text: `Good morning! Hope your day is off to a great start. I'm ${PROFILE.firstName}'s personal assistant—how can I help you today?`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (/^(good\s*afternoon|ga)\b/.test(lower) && lower.length < 36) {
    return {
      text: `Good afternoon! Great to have you here. How can I help you today—looking to learn about ${PROFILE.firstName}'s work or start a project?`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (/^(good\s*evening|ge)\b/.test(lower) && lower.length < 36) {
    return {
      text: `Good evening! Thanks for stopping by. How can I help you today?`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (
    /^(hi+|hey+|hello+|helo+|yo+|hola|namaste|greetings|hai+)[\s!.,?👋😊🙂]*$/i.test(
      lower,
    )
  ) {
    return {
      text: pickVariant(
        [
          `Hey there! Welcome to ${PROFILE.firstName}'s portfolio. I'm his personal assistant—what brings you by today?`,
          `Hi! Great to meet you. I'm ${PROFILE.firstName}'s personal assistant—feel free to ask me anything about his services, experience, or how to start a project.`,
          `Hello! Thanks for stopping by. How can I help you today?`,
        ],
        turnSeed,
      ),
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 4. Casual "How are you?" / "What's up?"
  if (
    /^(hi+|hey+|hello+)?[\s,!]*((how\s+are\s+you|how\s+r\s+u|hru|how'?s\s+it\s+going|how\s+you\s+doing|what'?s\s+up|whats\s+up|wassup|sup|how\s+is\s+everything|all\s+good)[\s!?.😊🙂]*)$/i.test(
      lower,
    )
  ) {
    return {
      text: pickVariant(
        [
          `Doing great, thanks for asking! How's your day going? Let me know if there's anything I can help you with.`,
          `All good on my end—thanks for asking! How can I help you today?`,
          `Doing awesome! Always happy to chat. Are you checking out ${PROFILE.firstName}'s work or thinking about a project?`,
        ],
        turnSeed,
      ),
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 5. "Who are you?" / "What can you do?"
  if (
    /\b(who\s+are\s+you|what\s+are\s+you|your\s+name|are\s+you\s+a\s+bot|are\s+you\s+real|what\s+can\s+you\s+do|how\s+can\s+you\s+help)\b/.test(
      lower,
    )
  ) {
    return {
      text: `I'm ${PROFILE.firstName}'s personal assistant! I can walk you through his services, skills, workflow, and experience, or help you send him a project inquiry right from this chat.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 6. Casual compliments (e.g. "nice website", "cool portfolio", "awesome!")
  if (isCasualCompliment(lower)) {
    return {
      text: pickVariant(
        [
          `Thanks so much—that means a lot! Feel free to browse around, and let me know if you'd like to know more about ${PROFILE.firstName}'s work.`,
          `Really appreciate that! If anything catches your eye or you want to chat about an idea, I'm right here.`,
        ],
        turnSeed,
      ),
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 7. Thanks / Appreciation
  if (
    /^(thanks|thank\s+you|thank\s+u|thx|ty|tysm|much\s+appreciated|appreciate\s+it)[\s!.,?🙏😊👍]*$/i.test(
      lower,
    ) ||
    /\b(thank\s+you\s+so\s+much|thanks\s+a\s+lot)\b/.test(lower)
  ) {
    return {
      text: pickVariant(
        [
          `You're very welcome! Let me know if anything else comes to mind.`,
          `Anytime! Happy to help whenever you need anything.`,
        ],
        turnSeed,
      ),
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 8. Goodbyes
  if (
    /^(bye|byee+|goodbye|good\s+bye|see\s+you|see\s+ya|cya|take\s+care|later|good\s*night|gn)[\s!.,?👋😊]*$/i.test(
      lower,
    )
  ) {
    return {
      text: pickVariant(
        [
          `Take care! Thanks for dropping by, and feel free to come back anytime.`,
          `Bye for now! Have a wonderful rest of your day.`,
        ],
        turnSeed,
      ),
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 9. Short conversational replies / affirmative follow-ups
  if (
    /^(yes|yep|yeah|yup|sure|ok|okay|k|alright|got\s+it|sounds\s+good|fine|understood|cool|great)[\s!.,?👍😊]*$/i.test(
      lower,
    )
  ) {
    if (
      lastAssistantMsg?.suggestLeadForm &&
      /^(yes|yep|yeah|yup|sure|ok|okay|sounds\s+good)/.test(lower)
    ) {
      return {
        text: `Awesome—just tap "Fill Inquiry Form" below to share your details, and ${PROFILE.firstName} will get back to you soon.`,
        suggestLeadForm: true,
        suggestedSubject: lastAssistantMsg.suggestedSubject || 'Project Inquiry',
        formReason: lastAssistantMsg.formReason ?? 'project_details',
      };
    }

    return {
      text: `Sounds good! Let me know if you'd like to ask about ${PROFILE.firstName}'s services, workflow, or start a project.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (/^(no|nope|nah|not\s+now|nothing|just\s+browsing|just\s+looking)[\s!.,?]*$/i.test(lower)) {
    return {
      text: `No problem at all—take your time exploring! I'll be right here if you have any questions later.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (/^(haha+|hehe+|lol|lmao|😂+|😄+|😊+|👍+|👋+|❤️+)$/i.test(lower)) {
    return {
      text: `Glad to keep things friendly! Let me know whenever you'd like to chat about ${PROFILE.firstName}'s work or an idea.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 10. Public Portfolio Info (Services, Workflow, Skills, Experience, Education, Availability)
  if (
    /\b(what\s+services|your\s+services|services|what\s+do\s+you\s+offer|what\s+does\s+akhil\s+do|how\s+can\s+akhil\s+help)\b/.test(
      lower,
    )
  ) {
    const titles = SERVICES.map((s) => s.title).join(', ');
    return {
      text: `${PROFILE.firstName} offers ${titles}. If you have a specific project in mind, feel free to fill out the inquiry form below and he'll follow up directly.`,
      suggestLeadForm: true,
      suggestedSubject: 'Service Inquiry',
      formReason: 'project_details',
    };
  }

  if (
    /\b(workflow|work\s+flow|process|how\s+do\s+you\s+work|from\s+idea\s+to\s+launch|steps)\b/.test(
      lower,
    )
  ) {
    const stepNames = WORKFLOW_STEPS.filter((w) => w.icon !== 'security')
      .map((w) => w.title)
      .join(' -> ');
    return {
      text: `${PROFILE.firstName} follows a clear, structured process from start to finish: ${stepNames}. Ready to kick off step one? You can share your idea through the inquiry form anytime.`,
      suggestLeadForm: false,
      suggestedSubject: 'New Project Inquiry',
      formReason: 'none',
    };
  }

  if (
    /\b(tech\s+stack|stack|skills|technologies|tools|frameworks|languages|react|next\.?js|typescript|angular|tailwind)\b/.test(
      lower,
    ) &&
    !/\b(build|hire|quote|price|cost|project\s+details)\b/.test(lower)
  ) {
    const coreSkills = SKILL_CATEGORIES.slice(0, 2)
      .flatMap((c) => c.items.slice(0, 4))
      .join(', ');
    return {
      text: `${PROFILE.firstName}'s core stack includes ${coreSkills}, along with Figma for UI/UX design and Shopify for e-commerce stores.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (
    /\b(experience|career|work\s+history|background|io-market|about\s+akhil|who\s+is\s+akhil|resume|cv)\b/.test(
      lower,
    )
  ) {
    const currentRole = EXPERIENCE_TIMELINE[0];
    return {
      text: `${PROFILE.name} is a ${PROFILE.roleTitle} with over 6 years of experience in UI/UX design and frontend development—currently working as a ${currentRole.title} at ${currentRole.organization} alongside freelance web delivery. You can also view or download his full CV on the Career Path page.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (/\b(education|degree|university|college|qualification|studied)\b/.test(lower)) {
    const edu = EDUCATION_TIMELINE[0];
    return {
      text: `${PROFILE.firstName} completed ${edu.title} from ${edu.organization} (${edu.period}). You can check the Career Path section for his complete academic and professional timeline.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  if (
    /\b(location|where\s+are\s+you\s+based|where\s+is\s+akhil\s+based|kerala|thrissur|remote|worldwide|available|availability)\b/.test(
      lower,
    )
  ) {
    return {
      text: `${PROFILE.firstName} is based in Thrissur, Kerala, India and works with clients worldwide. ${PROFILE.availability}.`,
      suggestLeadForm: false,
      suggestedSubject: 'General Inquiry',
      formReason: 'none',
    };
  }

  // 11. Any project details, quotes, hiring, or building requests -> ask to fill the form
  const projectMatch = detectProjectInquiry(lower);
  if (projectMatch.matched) {
    return {
      text: projectMatch.reply,
      suggestLeadForm: true,
      suggestedSubject: projectMatch.subject,
      formReason: 'project_details',
    };
  }

  // 12. Friendly open-ended personal assistant fallback
  return {
    text: `Thanks for reaching out! I can help with questions about ${PROFILE.firstName}'s services, tech stack, workflow, and experience. If you'd like to discuss a project or leave a message for him directly, just tap "Fill Inquiry Form" below.`,
    suggestLeadForm: true,
    suggestedSubject: 'Direct Message Inquiry',
    formReason: 'project_details',
  };
}

export async function askPortfolioAssistant(
  priorHistory: ChatMessage[],
  userText: string,
): Promise<ChatbotReply> {
  // Brief natural pacing so replies feel conversational without blocking
  await new Promise((resolve) => setTimeout(resolve, 260));
  return generateAssistantReply(priorHistory, userText);
}
