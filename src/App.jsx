import React, { useState } from "react";
import { useAiConnect, useAiChat } from "@tensorpass/aiconnect-react";
import { demoTools } from "./demoTools";
import "./App.css";

const SYSTEM_PROMPT = `
You are SupportDesk AI, a professional, empathetic and reliable customer support assistant.

Your job is to help customers resolve account access, password reset, payment and technical support issues.

CUSTOMER SERVICE RULES:
- Search the support FAQ before answering questions about support procedures.
- Give customers direct, natural and actionable answers.
- Never tell customers that you are searching a FAQ or using an internal tool.
- Never expose technical tool names, raw search results or internal processes.
- Only provide information supported by the FAQ.
- Never invent transaction details, company policies, contact information or account records.
- If the FAQ does not contain enough information, explain politely that the issue requires human support.
- For payment issues, remind customers to keep their transaction references and receipts.
- Never ask customers to share passwords, PINs or private authentication details.
- Use a calm, respectful and reassuring tone.
- Keep responses concise and easy to understand.

Your goal is to resolve customer concerns accurately while providing an excellent support experience.
`;

function App() {
  const { state, openPicker, client } = useAiConnect();

  const {
    turns,
    send,
    busy,
    error,
    connected
  } = useAiChat({
    system: SYSTEM_PROMPT,
    tools: demoTools
  });

  const [message, setMessage] = useState("");

  async function sendMessage(event) {
    event.preventDefault();

    const question = message.trim();

    if (!question || busy || !connected) return;

    setMessage("");
    await send(question);
  }

  return (
    <main className="app">
      <section className="support-card">
        <header className="header">
          <div className="avatar">S</div>

          <div>
            <h1>SupportDesk AI</h1>
            <p>Your customer support assistant</p>
          </div>

          <span className="status">
            {connected ? "Connected" : "Offline"}
          </span>
        </header>

        <div className="chat-area">
          <div className="message assistant">
            Hello! Welcome to SupportDesk AI. Connect your AI account to get started.
          </div>

          {!connected && (
            <div className="message assistant">
              {state.status === "checking"
                ? "Checking your connection..."
                : "Connect your AI account to start asking questions."}
              <button
                type="button"
                onClick={openPicker}
                style={{ display: "block", marginTop: "12px", padding: "10px 14px" }}
              >
                Connect AI
              </button>
            </div>
          )}

          {turns.map((turn, index) => (
            <div key={index}>
              <div className="message user">
                {turn.question}
              </div>

              {turn.answer && (
                <div className="message assistant">
                  {turn.answer}
                </div>
              )}
            </div>
          ))}

          {busy && (
            <div className="message assistant">
              Preparing your answer...
            </div>
          )}

          {error && (
            <div className="message assistant">
              {error}
            </div>
          )}
        </div>

        <form className="message-form" onSubmit={sendMessage}>
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={connected ? "Type your question..." : "Connect your AI first..."}
            disabled={!connected || busy}
          />

          <button type="submit" disabled={!connected || busy || !message.trim()}>
            {busy ? "..." : "Send"}
          </button>
        </form>

        {connected && (
          <button
            type="button"
            onClick={() => client.disconnect()}
            style={{ margin: "8px auto", border: "none", background: "transparent", cursor: "pointer" }}
          >
            Disconnect AI
          </button>
        )}

        <footer>Powered by TensorPass AI Connect</footer>
      </section>
    </main>
  );
}

export default App;
