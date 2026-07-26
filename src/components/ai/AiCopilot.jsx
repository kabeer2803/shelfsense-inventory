import { useState } from "react";
import { answerInventoryQuery, COPILOT_SUGGESTIONS } from "../../lib/aiAssistant";
import { useApp } from "../../context/AppContext";

function Message({ msg }) {
  return (
    <div className={`copilot-msg ${msg.role}`}>
      {msg.role === "assistant" && <div className="copilot-avatar">AI</div>}
      <div className="copilot-bubble">
        <strong>{msg.title}</strong>
        <p>{msg.body}</p>
        {msg.bullets?.length > 0 && (
          <ul>
            {msg.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function AiCopilot({ compact = false }) {
  const { products, currentScenario, orders } = useApp();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      title: "ShelfSense Assistant",
      body: "Ask about reorders, stock alerts, forecasts, or category performance for your store.",
      bullets: [],
    },
  ]);

  const ask = (text) => {
    const query = text.trim();
    if (!query) return;
    const reply = answerInventoryQuery(query, { products, currentScenario, orders });
    setMessages((prev) => [
      ...prev,
      { role: "user", title: "You", body: query, bullets: [] },
      { role: "assistant", ...reply },
    ]);
    setInput("");
  };

  return (
    <div className={`copilot-panel${compact ? " compact" : ""}`}>
      <div className="copilot-head">
        <div>
          <h3>Store assistant</h3>
          <span className="hint">Natural-language answers from your inventory data</span>
        </div>
        <span className="ai-badge">Secure</span>
      </div>

      <div className="copilot-suggestions">
        {COPILOT_SUGGESTIONS.map((s) => (
          <button key={s} type="button" className="chip sm" onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="copilot-thread" role="log" aria-live="polite">
        {messages.map((m, i) => (
          <Message key={`${m.role}-${i}`} msg={m} />
        ))}
      </div>

      <form
        className="copilot-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Which products need reorder?"
          aria-label="Ask the inventory copilot"
          maxLength={200}
        />
        <button type="submit" className="btn sm">
          Ask
        </button>
      </form>
    </div>
  );
}
