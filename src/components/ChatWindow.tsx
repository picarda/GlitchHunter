"use client";

import { useEffect, useRef } from "react";
import { Message } from "@/hooks/useGlitchGame";
import { Bot, User } from "lucide-react";

interface ChatWindowProps {
    messages: Message[];
    isTyping: boolean;
}

export default function ChatWindow({ messages, isTyping }: ChatWindowProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50 rounded-xl border border-white/10 backdrop-blur-sm h-[60vh] md:h-[70vh]">
            {messages.map((msg) => (
                <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                    <div
                        className={`flex items-end max-w-[80%] gap-2 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                            }`}
                    >
                        {/* Avatar */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === "robot" ? "bg-teal-500" : "bg-blue-600"
                            }`}>
                            {msg.sender === "robot" ? <Bot size={18} className="text-white" /> : <User size={18} className="text-white" />}
                        </div>

                        {/* Bubble */}
                        <div
                            className={`px-4 py-2 rounded-2xl text-sm md:text-base leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300 ${msg.sender === "user"
                                    ? "bg-blue-600 text-white rounded-br-none"
                                    : "bg-teal-700/80 text-teal-50 rounded-bl-none border border-teal-600/50"
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                </div>
            ))}

            {isTyping && (
                <div className="flex justify-start">
                    <div className="flex items-end gap-2">
                        <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center shrink-0">
                            <Bot size={18} className="text-white" />
                        </div>
                        <div className="px-4 py-3 bg-teal-700/50 rounded-2xl rounded-bl-none border border-teal-600/30 flex space-x-1">
                            <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                        </div>
                    </div>
                </div>
            )}
            <div ref={bottomRef} />
        </div>
    );
}
