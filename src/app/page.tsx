"use client";

import { useState } from "react";
import ChatWindow from "@/components/ChatWindow";
import { useGlitchGame } from "@/hooks/useGlitchGame";
import { Send, Zap } from "lucide-react";

export default function Home() {
    const { messages, score, isTyping, handleUserResponse } = useGlitchGame();
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        handleUserResponse(inputValue);
        setInputValue("");
    };

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500/30">
            {/* Background Gradient Mesh */}
            <div className="fixed inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-600/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-2xl w-full mx-auto flex flex-col h-screen p-4 md:p-6">
                {/* Header */}
                <header className="flex items-center justify-between mb-6 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-teal-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20 text-white animate-pulse-slow">
                            <Zap size={24} fill="currentColor" />
                        </div>
                        <div>
                            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                                Glitch Hunter
                            </h1>
                            <p className="text-xs text-teal-400 font-medium">System Status: UNSTABLE</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end">
                        <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Score</span>
                        <div className="text-2xl font-mono font-bold text-teal-400 tabular-nums">
                            {score.toString().padStart(4, '0')}
                        </div>
                    </div>
                </header>

                {/* Chat Area */}
                <ChatWindow messages={messages} isTyping={isTyping} />

                {/* Input Area */}
                <form onSubmit={handleSubmit} className="mt-4 shrink-0 flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your answer here..."
                        className="flex-1 bg-slate-900/80 border border-slate-700 hover:border-teal-500/50 focus:border-teal-500 text-white placeholder-slate-500 rounded-xl px-4 py-3 outline-none transition-all shadow-sm"
                    />
                    <button
                        type="submit"
                        disabled={!inputValue.trim() || isTyping}
                        className="bg-teal-600 hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl aspect-square h-auto flex items-center justify-center transition-colors shadow-lg shadow-teal-900/20"
                    >
                        <Send size={20} />
                    </button>
                </form>

                <div className="mt-2 text-center text-[10px] text-slate-600">
                    Correct the robot when it glitches. Gain points for fixing bugs.
                </div>
            </div>
        </main>
    );
}
