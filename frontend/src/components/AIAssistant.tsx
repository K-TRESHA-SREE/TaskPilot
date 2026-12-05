"use client";

import { useState } from "react";
import api from "../services/api";
import { Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/api/assistant/chat", {
        message: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-150px)] flex-col rounded-xl border bg-white shadow-sm">

      <div className="flex items-center gap-3 border-b p-5">
        <Bot className="text-indigo-600" size={28} />

        <div>
          <h2 className="text-xl font-bold">TaskPilot AI</h2>
          <p className="text-sm text-gray-500">
            Your personal AI assistant
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5">

        {messages.length === 0 && (
          <div className="py-16 text-center">
            <Bot size={45} className="mx-auto mb-4 text-indigo-500" />
            <h3 className="font-semibold">
              How can I help you today?
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Ask about tasks, studies, coding or anything else.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <Bot className="mt-2 shrink-0 text-indigo-600" />
            )}

            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-xl p-4 text-sm leading-7 ${
                message.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {message.content}
            </div>

            {message.role === "user" && (
              <User className="mt-2 shrink-0 text-indigo-600" />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Loader2 className="animate-spin" size={18} />
            TaskPilot is thinking...
          </div>
        )}
      </div>

      <div className="flex gap-3 border-t p-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask TaskPilot anything..."
          className="flex-1 rounded-lg border px-4 py-3 text-sm outline-none focus:border-indigo-500"
        />

        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="rounded-lg bg-indigo-600 px-5 text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          <Send size={19} />
        </button>
      </div>

    </div>
  );
}