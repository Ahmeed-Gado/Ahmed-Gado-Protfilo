"use client";

import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import type { ChatMessage } from "@/lib/chat";

const GREETING: ChatMessage = { role: "assistant", content: "Hi, I'm Ahmed's AI assistant. Ask me about his projects, skills or experience." };
const SUGGESTIONS = ["What did Ahmed build at Ace Star Tech?", "Which projects use Laravel?", "Is Ahmed available now?"];
const MAX_INPUT = 1000;

async function askAssistant(messages: ChatMessage[]): Promise<ChatMessage> {
  const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages }) });
  if (response.status === 429) return { role: "assistant", content: "That's a lot of questions at once. Please wait a minute and try again." };
  if (!response.ok) throw new Error(`Chat failed with ${response.status}`);
  return response.json();
}

function MessageText({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s)]+[^\s).,])/g).map((part, index) =>
    index % 2 ? <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="break-all underline">{part}</a> : <span key={index}>{part}</span>);
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => { field.current?.focus(); }, []);
  // Braces matter: newer Chrome returns a promise from scrollTo, which React would treat as a cleanup function.
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages, pending, failed]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || pending) return;
    // A failed question is dropped from the history, so turns keep alternating.
    const history = [...(failed ? messages.slice(0, -1) : messages), { role: "user" as const, content }];
    setMessages(history);
    setInput("");
    setFailed(false);
    setPending(true);
    try {
      const reply = await askAssistant(history.slice(-8));
      setMessages([...history, reply]);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <section role="dialog" aria-label="Ahmed's AI assistant" data-lenis-prevent onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col border border-ink bg-paper text-ink sm:left-auto sm:right-6 sm:bottom-6 sm:w-96">
      <header className="flex items-center justify-between border-b border-line py-2 pl-5 pr-2">
        <h2 className="serif text-2xl">Ask about Ahmed<span className="text-red">.</span></h2>
        <button type="button" onClick={onClose} aria-label="Close assistant" className="grid size-11 place-items-center hover:text-red"><X size={20} /></button>
      </header>
      <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
        {messages.map((message, index) => (
          <p key={index} className={`w-fit max-w-[88%] whitespace-pre-wrap leading-relaxed ${message.role === "user" ? "ml-auto bg-ink px-4 py-2.5 text-white" : "border-l-2 border-red pl-4"}`}>
            <MessageText text={message.content} />
          </p>
        ))}
        {messages.length === 1 && (
          <ul className="space-y-1 pt-2">
            {SUGGESTIONS.map((question) => <li key={question}><button type="button" onClick={() => send(question)} className="min-h-11 text-left font-medium text-red hover:underline">{question}</button></li>)}
          </ul>
        )}
        {pending && <p className="border-l-2 border-red pl-4 text-muted motion-safe:animate-[dot_1.2s_ease_infinite]">Thinking</p>}
        {failed && <p role="alert" className="border-l-2 border-red pl-4">The assistant can&apos;t answer right now. Email <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a> instead.</p>}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); void send(input); }} className="flex border-t border-line">
        <label htmlFor="chat-question" className="sr-only">Your question</label>
        <input ref={field} id="chat-question" value={input} onChange={(event) => setInput(event.target.value)} maxLength={MAX_INPUT} autoComplete="off" placeholder="Type a question" className="min-w-0 flex-1 px-5 py-4 text-base outline-none placeholder:text-muted" />
        <button type="submit" disabled={!input.trim() || pending} aria-label="Send question" className="grid w-14 place-items-center text-red transition-colors hover:bg-red hover:text-white disabled:text-muted disabled:hover:bg-transparent"><SendHorizontal size={20} /></button>
      </form>
    </section>
  );
}

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); requestAnimationFrame(() => button.current?.focus()); };

  if (open) return <ChatPanel onClose={close} />;
  return (
    <button ref={button} type="button" onClick={() => setOpen(true)} aria-label="Ask the AI assistant about Ahmed" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-ink text-white ring-1 ring-white/50 transition-[background-color,transform] hover:bg-red active:scale-95">
      <MessageCircle size={24} />
    </button>
  );
}
