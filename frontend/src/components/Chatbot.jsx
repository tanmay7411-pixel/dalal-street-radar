import { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../api.js";

const WELCOME = {
  role: "bot",
  text: "radar-bot online. Ask me about GMP, subscription numbers or which IPO is heating up."
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function handleSend(e) {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const { reply } = await sendChatMessage(trimmed);
      setMessages((m) => [...m, { role: "bot", text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "bot", text: "Connection error -- is the backend server running on :5050?" }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 font-mono">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] h-[440px] bg-bg-panel border border-line rounded-lg shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-line bg-bg-raised">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gain animate-pulseDot" />
              <span className="text-xs text-ink-muted uppercase tracking-wider">
                radar-bot :: session
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-ink-faint hover:text-ink text-xs"
              aria-label="Close chatbot"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-3 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={`inline-block max-w-[85%] rounded px-3 py-2 leading-relaxed ${
                    m.role === "user"
                      ? "bg-signal/10 text-ink border border-signal/30"
                      : "bg-bg-raised text-ink-muted border border-line"
                  }`}
                >
                  {m.role === "bot" && <span className="text-gain">$ </span>}
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-left text-ink-faint">
                <span className="text-gain">$ </span>
                thinking<span className="animate-blink">...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="border-t border-line flex items-center px-2 py-2 gap-2">
            <span className="text-gain">&gt;</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ask about any IPO..."
              className="flex-1 bg-transparent outline-none text-ink placeholder:text-ink-faint text-xs"
            />
            <button
              type="submit"
              disabled={loading}
              className="text-gain hover:text-ink text-xs uppercase disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 rounded-full bg-gain text-bg font-display font-semibold shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Toggle chatbot"
      >
        {open ? "✕" : "AI"}
      </button>
    </div>
  );
}
