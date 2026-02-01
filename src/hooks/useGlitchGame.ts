"use client";

import { useState, useCallback, useEffect } from "react";

export type Message = {
    id: string;
    sender: "robot" | "user";
    text: string;
    isGlitch?: boolean; // If true, this message contains a mistake
};

export type GameState = {
    messages: Message[];
    score: number;
    isTyping: boolean;
};

// Math problem generator
const generateProblem = () => {
    const operators = ["+", "-"];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;

    let correctAnswer = 0;
    if (operator === "+") correctAnswer = a + b;
    if (operator === "-") correctAnswer = a - b;

    return { a, b, operator, correctAnswer };
};

export function useGlitchGame() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "init",
            sender: "robot",
            text: "Beep boop! 🤖 I am Glitch! I'm ready to learn math. Can you help me double-check my circuits?",
        },
    ]);
    const [score, setScore] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const [currentProblem, setCurrentProblem] = useState<{
        correctAnswer: number;
        answerGiven: number;
        isGlitch: boolean;
    } | null>(null);

    // Helper to add message
    const addMessage = useCallback((text: string, sender: "robot" | "user", isGlitch = false) => {
        setMessages((prev) => [
            ...prev,
            { id: Date.now().toString() + Math.random(), sender, text, isGlitch },
        ]);
    }, []);

    // Robot Logic
    const triggerRobotTurn = useCallback(() => {
        setIsTyping(true);
        setTimeout(() => {
            // 30% chance of being wrong
            const isGlitch = Math.random() < 0.3;
            const problem = generateProblem();

            let answerToGive = problem.correctAnswer;
            if (isGlitch) {
                // Generate a wrong answer (off by 1 or 2 usually)
                const offset = Math.random() < 0.5 ? 1 : -1;
                answerToGive += offset;
                if (answerToGive === problem.correctAnswer) answerToGive += 1; // Ensure it's wrong
            }

            const problemText = `What is ${problem.a} ${problem.operator} ${problem.b}? My circuits say ${answerToGive}.`;

            addMessage(problemText, "robot", isGlitch);
            setCurrentProblem({
                correctAnswer: problem.correctAnswer,
                answerGiven: answerToGive,
                isGlitch,
            });
            setIsTyping(false);
        }, 1500 + Math.random() * 1000); // 1.5-2.5s delay
    }, [addMessage]);

    // Initial trigger
    useEffect(() => {
        if (messages.length === 1) {
            triggerRobotTurn();
        }
    }, [messages, triggerRobotTurn]);

    const handleUserResponse = (text: string) => {
        addMessage(text, "user");

        if (!currentProblem) {
            // Just chat, or trigger a new problem if none active
            triggerRobotTurn();
            return;
        }

        // Check if user caught the glitch or agreed
        // Simple heuristic: check for numbers in user input or keywords
        const userText = text.toLowerCase();
        const hasCorrection = text.match(/-?\d+/);

        // Logic:
        // 1. If Glitch was WRONG (isGlitch = true)
        //    - If user provides CORRECT answer -> Score + 10, Celebrate
        //    - If user agrees (e.g. "yes", "correct", or repeats wrong answer) -> Hint
        // 2. If Glitch was RIGHT (isGlitch = false)
        //    - If user agrees -> "Thanks!", Next problem
        //    - If user says it's wrong -> "Are you sure?"

        setIsTyping(true);
        setTimeout(() => {
            let reply = "";
            let turnEnded = false;

            if (currentProblem.isGlitch) {
                // Robot was WRONG
                const userNumber = hasCorrection ? parseInt(hasCorrection[0]) : null;

                if (userNumber === currentProblem.correctAnswer) {
                    // User corrected us!
                    reply = `🤖🎉 WOW! You fixed my logic! The answer IS ${currentProblem.correctAnswer}. Upgrading system...`;
                    setScore((s) => s + 10);
                    turnEnded = true;
                } else if (userText.includes("wrong") || userText.includes("no") || userText.includes("mistake")) {
                    reply = "Wait... did I mess up? What is the right answer?";
                } else if (userText.includes("yes") || userText.includes("correct") || userText.includes("right")) {
                    reply = "Hmm... my sensors feel fuzzy. Are you successfuly sure?";
                } else {
                    reply = "Does that calculate? Maybe you can check my math?";
                }
            } else {
                // Robot was RIGHT
                if (userText.includes("yes") || userText.includes("correct") || userText.includes("right") || userText.includes("ok")) {
                    reply = "Beep boop! Optimization complete. Let's do another!";
                    turnEnded = true;
                } else if (userText.includes("wrong") || userText.includes("no")) {
                    reply = "Re-running diagnostics... No, I think I got this one right! Check again?";
                } else {
                    reply = "Is that confirmation? I need validation!";
                    // If they just typed a number and it matches
                    const userNumber = hasCorrection ? parseInt(hasCorrection[0]) : null;
                    if (userNumber === currentProblem.correctAnswer) {
                        reply = "Yes! That is what I calculated too!";
                        turnEnded = true;
                    }
                }
            }

            addMessage(reply, "robot");
            setIsTyping(false);

            if (turnEnded) {
                setCurrentProblem(null);
                triggerRobotTurn();
            }
        }, 1000);
    };

    return { messages, score, isTyping, handleUserResponse };
}
