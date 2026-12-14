import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Send,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  askPortfolioAssistant,
  type ChatMessage,
} from '../services/chatbotService';
import {
  createLead,
  extractFriendlyFirestoreError,
  LEAD_CONSTRAINTS,
} from '../services/leadsService';

interface PortfolioChatbotProps {
  onOpenContactPage: () => void;
}

const QUICK_PROMPTS = [
  'What services do you offer?',
  'Tell me about Student Projects',
  'What is your tech stack?',
  'How can I hire Akhil?',
];

export function PortfolioChatbot({ onOpenContactPage }: PortfolioChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi! I'm ${PROFILE.firstName}'s AI assistant. Ask me about React & Next.js web apps, UI/UX design, student projects, or leave your contact details for a quick quote.`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  // Inline Lead Capture Form state
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadSubject, setLeadSubject] = useState('Chatbot Project Inquiry');
  const [leadMessage, setLeadMessage] = useState('');
  const [leadError, setLeadError] = useState('');
  const [isSavingLead, setIsSavingLead] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, showLeadForm, isThinking]);

  useEffect(() => {
    if (isOpen && !showLeadForm) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, showLeadForm]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isThinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsThinking(true);

    try {
      const reply = await askPortfolioAssistant(nextHistory, trimmed);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        timestamp: Date.now(),
        suggestLeadForm: reply.suggestLeadForm,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorText =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach the assistant right now. You can still leave your contact details below.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: errorText,
          timestamp: Date.now(),
          suggestLeadForm: true,
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSavingLead) return;

    if (!leadName.trim()) {
      setLeadError('Please enter your name.');
      return;
    }
    if (!LEAD_CONSTRAINTS.emailPattern.test(leadEmail.trim())) {
      setLeadError('Please enter a valid email address.');
      return;
    }
    if (leadMessage.trim().length < 6) {
      setLeadError('Please share a brief note about your project.');
      return;
    }

    setLeadError('');
    setIsSavingLead(true);

    const transcript = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Bot'}: ${m.text}`)
      .join('\n');

    try {
      await createLead({
        name: leadName.trim(),
        email: leadEmail.trim(),
        phone: leadPhone.trim(),
        subject: leadSubject.trim() || 'Chatbot Inquiry',
        message: leadMessage.trim(),
        source: 'chatbot',
        chatTranscript: transcript,
      });

      setShowLeadForm(false);
      setLeadName('');
      setLeadEmail('');
      setLeadPhone('');
      setLeadMessage('');
      setMessages((prev) => [
        ...prev,
        {
          id: `lead-ok-${Date.now()}`,
          role: 'assistant',
          text: `Thanks! Your inquiry has been saved. ${PROFILE.firstName} will get back to you soon.`,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      setLeadError(
        extractFriendlyFirestoreError(
          err,
          'Could not save your inquiry right now.',
        ),
      );
    } finally {
      setIsSavingLead(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label="Portfolio AI Chatbot"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[min(78vh,580px)] flex flex-col rounded-2xl overflow-hidden bg-[#ECF0F3] dark:bg-[#0D0D14] border border-white/80 dark:border-[#FF014F]/30 shadow-[0_20px_50px_rgba(15,23,42,0.22)] dark:shadow-[0_22px_55px_rgba(0,0,0,0.8)]"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#1E2125] to-[#2B2F36] dark:from-[#161621] dark:to-[#101018] text-white flex items-center justify-between gap-3 border-b border-white/10 dark:border-[#FF014F]/25">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#FF014F] flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(255,1,79,0.4)]">
                <Bot className="w-5 h-5 text-white" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight truncate">
                  {PROFILE.firstName}&apos;s AI Assistant
                </p>
                <p className="text-[11px] text-white/75 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  <span>Online · Portfolio &amp; Lead Desk</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowLeadForm((v) => !v)}
                title={showLeadForm ? 'Back to chat' : 'Leave your contact details'}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-[#FF014F] text-white transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{showLeadForm ? 'Chat' : 'Leave Details'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body: Either Lead Capture Form or Chat Messages */}
          {showLeadForm ? (
            <form
              onSubmit={handleLeadSubmit}
              className="p-4 space-y-3 overflow-y-auto flex-1 bg-[#F7F9FB] dark:bg-[#0B0B10]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                    Send an Inquiry to {PROFILE.firstName}
                  </h3>
                  <p className="text-[12px] text-[#64707D] dark:text-[#A1A1AA] mt-0.5">
                    Saved directly to the Admin Leads dashboard.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  maxLength={LEAD_CONSTRAINTS.nameMax}
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="surface-input w-full rounded-lg px-3 py-2 text-[13px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    maxLength={LEAD_CONSTRAINTS.emailMax}
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="surface-input w-full rounded-lg px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    maxLength={LEAD_CONSTRAINTS.phoneMax}
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="surface-input w-full rounded-lg px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-1">
                  Topic / Project Type
                </label>
                <input
                  type="text"
                  maxLength={LEAD_CONSTRAINTS.subjectMax}
                  value={leadSubject}
                  onChange={(e) => setLeadSubject(e.target.value)}
                  placeholder="Web App, Student Project, Shopify..."
                  className="surface-input w-full rounded-lg px-3 py-2 text-[13px]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-1">
                  Project Details *
                </label>
                <textarea
                  rows={3}
                  maxLength={LEAD_CONSTRAINTS.messageMax}
                  value={leadMessage}
                  onChange={(e) => setLeadMessage(e.target.value)}
                  placeholder="Briefly describe what you'd like to build..."
                  className="surface-input w-full rounded-lg px-3 py-2 text-[13px] resize-none"
                />
              </div>

              {leadError && (
                <p className="text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                  {leadError}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSavingLead}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#FF014F] hover:bg-[#D90042] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {isSavingLead ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLeadForm(false)}
                  className="surface-btn px-3.5 py-2.5 rounded-lg text-[12px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F9FB] dark:bg-[#0B0B10]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-[#FF014F] text-white rounded-br-sm shadow-[0_6px_16px_rgba(255,1,79,0.22)]'
                          : 'bg-white dark:bg-[#15151F] text-[#1E2125] dark:text-[#E4E4E7] border border-[#DCE1E7] dark:border-[#FF014F]/20 rounded-bl-sm shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.role === 'assistant' && msg.suggestLeadForm && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setShowLeadForm(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF014F]/10 hover:bg-[#FF014F] text-[#FF014F] hover:text-white text-[12px] font-semibold transition-colors cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Leave Contact Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onOpenContactPage();
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#15151F] border border-[#DCE1E7] dark:border-white/10 text-[12px] font-medium text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F] transition-colors cursor-pointer"
                        >
                          <span>Full Contact Form</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}

                {isThinking && (
                  <div className="flex items-start">
                    <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-white dark:bg-[#15151F] border border-[#DCE1E7] dark:border-[#FF014F]/20 text-[13px] text-[#64707D] dark:text-[#A1A1AA] inline-flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF014F]" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}

                {messages.length <= 2 && !isThinking && (
                  <div className="pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64707D] dark:text-[#A1A1AA] mb-2">
                      Quick Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="text-left px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#15151F] border border-[#DCE1E7] dark:border-[#FF014F]/25 hover:border-[#FF014F] text-[12px] font-medium text-[#3C3E41] dark:text-[#D4D4D8] hover:text-[#FF014F] transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input bar */}
              <form
                onSubmit={handleChatSubmit}
                className="p-3 bg-[#ECF0F3] dark:bg-[#101018] border-t border-[#DCE1E7] dark:border-[#FF014F]/20 flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, projects, pricing..."
                  className="surface-input flex-1 rounded-xl px-3.5 py-2.5 text-[13px]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl bg-[#FF014F] hover:bg-[#D90042] disabled:opacity-50 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </section>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close AI chat assistant' : 'Open AI chat assistant'}
        className="group relative inline-flex items-center gap-2.5 px-4 h-13 rounded-full bg-[#FF014F] hover:bg-[#D90042] text-white font-semibold text-[14px] shadow-[0_10px_28px_rgba(255,1,79,0.38)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-5 h-5" />
            <span className="hidden sm:inline">Close Chat</span>
          </>
        ) : (
          <>
            <span className="relative flex items-center justify-center">
              <MessageSquarePlus className="w-5 h-5" />
              <Sparkles className="w-3 h-3 absolute -top-1.5 -right-1.5 text-amber-200" />
            </span>
            <span>Chat with AI</span>
          </>
        )}
      </button>
    </div>
  );
}
