
"use client";

import { useState } from "react";
import Button from "@/components/Button";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(e) {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: messages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(err.message || "Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold">
        Micro-Mentor AI
      </h1>

      <p className="mb-6 text-gray-500">
        Ask me to find the right mentor for your learning goals.
      </p>

      <div className="flex-1 space-y-4 rounded-xl border border-[#E5E7EB] bg-white p-4">
        {messages.length === 0 && (
          <p className="text-gray-500">
            Try asking: Who can help me with DSA?
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`rounded-lg p-3 ${
              msg.role === "user"
                ? "ml-auto max-w-[85%] bg-blue-100 text-gray-900"
                : "mr-auto max-w-[85%] bg-gray-100 text-gray-900"
            }`}
          >
            <strong>
              {msg.role === "user" ? "You" : "AI Mentor"}
            </strong>
            <p className="mt-1 whitespace-pre-wrap">
              {msg.content}
            </p>
          </div>
        ))}

        {loading && (
          <p className="text-gray-500">Thinking...</p>
        )}

        {error && (
          <p className="text-red-600">{error}</p>
        )}
      </div>

      <form onSubmit={sendMessage} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="min-w-0 flex-1 rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 outline-none focus:border-[#2563EB]"
          disabled={loading}
        />

        <Button type="submit" disabled={loading || !input.trim()}>
          Send
        </Button>
      </form>
    </div>
  );
}
