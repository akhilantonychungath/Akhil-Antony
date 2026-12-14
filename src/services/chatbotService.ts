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
  mode: 'gemini';
}

export async function askPortfolioAssistant(
  history: ChatMessage[],
  userText: string,
): Promise<ChatbotReply> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userText,
      history: history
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
    error?: string;
  };

  if (!response.ok || !data.text) {
    throw new Error(
      data.error || 'Unable to get a response from the assistant right now.',
    );
  }

  return {
    text: data.text,
    suggestLeadForm: Boolean(data.suggestLeadForm),
    mode: 'gemini',
  };
}
