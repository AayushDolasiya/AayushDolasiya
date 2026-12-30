import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { content } from "../../data/content";
import {
  CoffeeSticker,
  FlowerSticker,
  HeartSticker,
  SmileySticker,
  StarSticker,
  WashiTapeSticker,
} from "../../icons/ChatStickers";

type MessageEntry = {
  id: string;
  sender: "question" | "answer";
  text: string;
};

export function ChatStickers() {
  return (
    <div className="hidden md:block pointer-events-none select-none" aria-hidden="true">
      <StarSticker className="absolute -right-[14px] top-[44px] w-[46px] h-[46px] z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.14)] rotate-[8deg]" />
      <FlowerSticker className="absolute -right-[22px] top-[92px] w-[50px] h-[50px] z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.14)]" />
      <SmileySticker className="absolute -left-[22px] top-[140px] w-[44px] h-[44px] z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.14)] -rotate-[8deg]" />
      <CoffeeSticker className="absolute -left-[24px] bottom-[106px] w-[48px] h-[48px] z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.14)] -rotate-[6deg]" />
      <HeartSticker className="absolute -right-[18px] bottom-[132px] w-[42px] h-[38px] z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.14)] rotate-[12deg]" />
      <WashiTapeSticker className="absolute -right-[26px] bottom-[72px] w-[72px] h-[28px] z-20 drop-shadow-[0_3px_5px_rgba(0,0,0,0.12)] -rotate-[24deg]" />
    </div>
  );
}

export function ChatTitleSlot() {
  return (
    <div className="flex flex-col items-start leading-tight w-full pl-1">
      <span className="text-[14.5px] font-bold text-[#111111]">
        {content.chat.headerTitle}
      </span>
      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#6B6B6B]">
        <span className="w-2 h-2 rounded-full bg-[#28C840]" aria-hidden="true" />
        <span>{content.chat.status}</span>
        <svg viewBox="0 0 18 14" className="w-3.5 h-3 text-[#7A7A7A]" fill="currentColor" aria-hidden="true">
          <circle cx="6.2" cy="4.2" r="2.4" />
          <path d="M1.5 12c0-2.6 2.1-4.5 4.7-4.5S11 9.4 11 12" />
          <circle cx="12.6" cy="5.2" r="1.8" opacity="0.7" />
          <path d="M11.6 8.3c2 .1 3.7 1.6 3.7 3.7" opacity="0.7" />
        </svg>
      </span>
    </div>
  );
}

export function ChatWindowBody() {
  const prefersReduced = useReducedMotion();
  const [messages, setMessages] = useState<MessageEntry[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "end" });
  }, [messages, typing, prefersReduced]);

  const askQuestion = (q: (typeof content.chat.questions)[number]) => {
    if (typing) return;
    setMessages((prev) => [
      ...prev,
      { id: `${q.id}-q-${Date.now()}`, sender: "question", text: q.question },
    ]);
    setTyping(true);
    const delay = prefersReduced ? 50 : 480;
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `${q.id}-a-${Date.now()}`, sender: "answer", text: q.answer },
      ]);
    }, delay);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const mailto = `mailto:${content.profile.email}?subject=${encodeURIComponent(
      `Message from ${content.profile.firstName}'s Desktop Portfolio`
    )}&body=${encodeURIComponent(text)}`;
    window.location.href = mailto;
    setDraft("");
  };

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF]">
      {/* Scrollable conversation & starter black bubble prompts */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5">
        {content.chat.questions.map((item) => (
          <div key={item.id} className="flex justify-start">
            <button
              type="button"
              onClick={() => askQuestion(item)}
              className="relative text-left bg-[#0C0C0C] hover:bg-[#222222] text-white text-[16px] font-normal px-4 min-h-[38px] py-1.5 rounded-[19px] rounded-bl-[6px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8] focus-visible:outline-offset-2"
            >
              {item.question}
            </button>
          </div>
        ))}

        {/* Dynamic replies appended after clicking a question */}
        {messages.length > 0 && (
          <div className="pt-3 mt-3 border-t border-[#ECECE8] space-y-2.5">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className={`flex ${msg.sender === "answer" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] text-[14.5px] leading-snug px-3.5 py-2 rounded-[16px] ${
                    msg.sender === "answer"
                      ? "bg-[#EFEFEC] text-[#111111] rounded-br-[5px]"
                      : "bg-[#111111] text-white rounded-bl-[5px]"
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}

            {typing && (
              <div className="flex justify-end" aria-live="polite" aria-label="Typing reply">
                <div className="bg-[#EFEFEC] text-[#666666] px-4 py-2 rounded-[16px] rounded-br-[5px] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#777] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#777] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#777] animate-bounce" />
                </div>
              </div>
            )}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Message input footer (opens mailto:) */}
      <form
        onSubmit={handleSend}
        className="shrink-0 p-3 bg-[#F7F7F5] border-t border-[#E4E4E0] flex items-center gap-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={content.chat.inputPlaceholder}
          aria-label={content.chat.inputPlaceholder}
          className="flex-1 h-[38px] px-4 rounded-full bg-white border border-[#D8D8D4] text-[14px] text-[#111111] placeholder:text-[#888884] focus:outline-none focus:border-[#1A73E8]"
        />
        <button
          type="submit"
          aria-label={content.chat.sendLabel}
          className="w-[34px] h-[34px] rounded-full bg-[#C8C8C4] hover:bg-[#111111] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8]"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4 translate-x-[0.5px]" fill="currentColor" aria-hidden="true">
            <path d="M3 3.5l14.5 6.5L3 16.5l2.2-5.2L11 10 5.2 8.7 3 3.5Z" />
          </svg>
        </button>
      </form>
    </div>
  );
}
