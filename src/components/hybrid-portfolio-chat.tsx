"use client";

import { useEffect, useRef, useState } from 'react';

import {
  Bot,
  Send,
  X,
  Mic,
  Volume2,
  RotateCcw,
  ExternalLink
} from 'lucide-react';

type Source = {
  title: string;
  url: string;
};

type Message = {
  role: 'user' | 'assistant';
  text: string;
  sources?: Source[];
  mode?: 'local' | 'gemini' | 'groq';
};

type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const welcome: Message = {
  role: 'assistant',
  text:
    "Hello! I am JARVIS, Vikash's portfolio assistant. Ask me about his projects, skills, education or engineering experience.",
  mode: 'local'
};

const suggestions = [
  'What are his technical skills?',
  'Explain MediVision AI.',
  'Tell me about TB-Screen AI.',
  'Explain MediCompare AI.',
  'Explain Salesforce CRM.',
  'Tell me about JARVIS Local AI.',
  'Show all projects.',
  'Why should we hire Vikash as an AI Engineer?'
];

export default function HybridPortfolioChat() {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] =
    useState<Message[]>([welcome]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [allowCloud, setAllowCloud] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState('');

  const endRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<Recognition | null>(null);
  const pending = useRef(false);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
      recognitionRef.current?.stop();
    };
  }, []);

  function speak(text: string) {
    if (!('speechSynthesis' in window)) {
      setVoiceError('Speech output is unavailable in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-IN';
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
  }

  function startVoice() {
    setVoiceError('');

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const speechWindow = window as SpeechWindow;

    const Constructor =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition;

    if (!Constructor) {
      setVoiceError('Voice input is unavailable. Please type your question.');
      return;
    }

    const recognition = new Constructor();

    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = event => {
      const transcript = event.results[0]?.[0]?.transcript || '';

      setInput(transcript.slice(0, 600));
    };

    recognition.onerror = () => {
      setListening(false);
      setVoiceError('Microphone recognition failed.');
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setListening(true);
    } catch {
      setVoiceError('Unable to start microphone.');
      setListening(false);
    }
  }

  function closeChat() {
    recognitionRef.current?.stop();

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setOpen(false);
  }

  function resetChat() {
    if (pending.current) return;

    recognitionRef.current?.stop();

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setMessages([welcome]);
    setInput('');
    setVoiceError('');
  }

  async function sendQuestion(value: string) {
    const question = value.trim();

    if (!question || pending.current) return;

    const previousQuestion = [...messages]
      .reverse()
      .find(message => message.role === 'user')
      ?.text || '';

    pending.current = true;
    setLoading(true);
    setInput('');

    setMessages(current => [
      ...current,
      { role: 'user', text: question }
    ]);

    const controller = new AbortController();
    requestRef.current = controller;

    const timeout = window.setTimeout(
      () => controller.abort(),
      25000
    );

    try {
      const response = await fetch('/api/portfolio-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          question,
          previousQuestion,
          allowCloud
        }),
        signal: controller.signal
      });

      const data = await response.json();

      if (!response.ok || typeof data.answer !== 'string') {
        throw new Error(data.error || 'Invalid response');
      }

      setMessages(current => [
        ...current,
        {
          role: 'assistant',
          text: data.answer,
          sources: Array.isArray(data.sources)
            ? data.sources
            : [],
          mode: data.mode
        }
      ]);

    } catch {
      setMessages(current => [
        ...current,
        {
          role: 'assistant',
          text:
            'I could not connect to the portfolio service. Please try again or explore the project cards directly.'
        }
      ]);

    } finally {
      window.clearTimeout(timeout);
      requestRef.current = null;
      pending.current = false;
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <section
          aria-label="JARVIS portfolio assistant"
          className="fixed bottom-24 right-4 z-[100] flex h-[min(650px,75dvh)] w-[calc(100%_-_2rem)] max-w-[420px] flex-col overflow-hidden rounded-2xl border border-primary/40 bg-background shadow-2xl"
        >
          <header className="flex items-center gap-3 border-b bg-secondary p-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Bot className="h-6 w-6 text-primary" />
            </div>

            <div className="flex-1">
              <h2 className="font-bold text-primary">
                JARVIS
              </h2>
              <p className="text-xs text-muted-foreground">
                Hybrid Portfolio Assistant
              </p>
            </div>

            <button
              type="button"
              title="Clear conversation"
              aria-label="Clear conversation"
              disabled={loading}
              onClick={resetChat}
              className="rounded-md p-2 hover:bg-muted disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Close chat"
              onClick={closeChat}
              className="rounded-md p-2 hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto p-4"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === 'user'
                    ? 'ml-8 rounded-xl bg-primary/10 p-3'
                    : 'mr-6 rounded-xl bg-secondary p-3'
                }
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">
                    {message.role === 'user' ? 'You' : 'JARVIS'}
                  </span>

                  {message.role === 'assistant' && (
                    <button
                      type="button"
                      aria-label="Read answer aloud"
                      onClick={() => speak(message.text)}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                  {message.text}
                </p>

                {message.sources?.map(source => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-2 break-all text-xs text-primary hover:underline"
                  >
                    <ExternalLink className="h-3 w-3 shrink-0" />
                    {source.title}
                  </a>
                ))}

                {message.mode && (
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    {message.mode === 'local'
                      ? 'Portfolio knowledge'
                      : `AI-assisted: ${message.mode}`}
                  </p>
                )}
              </div>
            ))}

            {loading && (
              <p className="animate-pulse text-sm text-primary">
                JARVIS is checking the portfolio...
              </p>
            )}

            {messages.length === 1 && (
              <div className="space-y-2">
                {suggestions.map(question => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendQuestion(question)}
                    className="w-full rounded-lg border p-2 text-left text-xs hover:border-primary hover:text-primary"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="space-y-2 border-t p-3">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={allowCloud}
                onChange={event => setAllowCloud(event.target.checked)}
                disabled={loading}
              />
              Allow optional cloud AI for complex questions
            </label>

            <form
              onSubmit={event => {
                event.preventDefault();
                void sendQuestion(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={event => setInput(event.target.value)}
                placeholder="Ask about Vikash..."
                aria-label="Your question"
                maxLength={600}
                disabled={loading}
                className="min-w-0 flex-1 rounded-lg border bg-background p-2 text-sm outline-none focus:border-primary"
              />

              <button
                type="button"
                onClick={startVoice}
                aria-label="Voice input"
                disabled={loading}
                className={`rounded-lg border p-2 ${
                  listening
                    ? 'text-red-500'
                    : 'text-primary'
                }`}
              >
                <Mic className="h-5 w-5" />
              </button>

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="rounded-lg bg-primary p-2 text-primary-foreground disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>

            {voiceError && (
              <p className="text-xs text-muted-foreground">
                {voiceError}
              </p>
            )}

            <p className="text-[10px] leading-relaxed text-muted-foreground">
              Cloud AI is optional. When enabled, complex questions
              may be sent to Gemini or Groq. Browser speech recognition
              may also use an online service. Do not enter sensitive
              information. AI-generated answers may contain mistakes.
            </p>
          </div>
        </section>
      )}

      <button
        type="button"
        aria-label={open ? 'Close JARVIS' : 'Open JARVIS'}
        aria-expanded={open}
        onClick={() => {
          if (open) closeChat();
          else setOpen(true);
        }}
        className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <Bot className="h-6 w-6" />
        )}

        {open ? 'Close' : 'Ask JARVIS'}
      </button>
    </>
  );
}