"use client";

import { useState } from "react";
import { questions } from "@/data/questions";

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold">🎉 Quiz Finished</h1>
        <p className="mt-4 text-xl">
          Your Score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen bg-blue-50">
      <div className="bg-white p-6 rounded-xl shadow-md w-96">
        <h2 className="text-lg font-semibold mb-4">
          {questions[current].question}
        </h2>

        <div className="space-y-2">
          {questions[current].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              {opt}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Question {current + 1} / {questions.length}
        </p>
      </div>
    </div>
  );
}