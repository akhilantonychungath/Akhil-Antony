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
  mode: 'gemini';
}

export async function askPortfolioAssistant(
  priorHistory: ChatMessage[],
  userText: string,
): Promise<ChatbotReply> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userText,
      history: priorHistory
        .filter((msg) => msg.id !== 'welcome')
        .slice(-8)
        .map((msg) => ({
          role: msg.role,
          text: msg.text,
        })),
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    text?: string;
    suggestLeadForm?: boolean;
    suggestedSubject?: string;
    formReason?: ChatbotFormReason;
    error?: string;
  };

  if (!response.ok || !data.text) {
    throw new Error(
      data.error ||
        'Unable to get a response right now. Please fill out the inquiry form below.',
    );
  }

  return {
    text: data.text,
    suggestLeadForm: Boolean(data.suggestLeadForm),
    suggestedSubject: data.suggestedSubject?.trim() || 'Project Inquiry',
    formReason: data.formReason ?? 'none',
    mode: 'gemini',
  };
}
