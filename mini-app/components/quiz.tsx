"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";
import QuizResult from "./quiz-result";

const questions = [
  {
    question: "What is your favorite activity?",
    options: [
      { text: "Chasing mice", animal: "cat" },
      { text: "Playing fetch", animal: "dog" },
      { text: "Hunting in the woods", animal: "fox" },
      { text: "Nibbling on seeds", animal: "hamster" },
      { text: "Galloping in fields", animal: "horse" },
    ],
  },
  {
    question: "Which environment do you prefer?",
    options: [
      { text: "Quiet indoor spaces", animal: "cat" },
      { text: "Open parks", animal: "dog" },
      { text: "Dense forests", animal: "fox" },
      { text: "Small cages", animal: "hamster" },
      { text: "Wide open pastures", animal: "horse" },
    ],
  },
  {
    question: "What’s your personality like?",
    options: [
      { text: "Independent", animal: "cat" },
      { text: "Friendly", animal: "dog" },
      { text: "Clever", animal: "fox" },
      { text: "Curious", animal: "hamster" },
      { text: "Strong", animal: "horse" },
    ],
  },
  {
    question: "How do you handle stress?",
    options: [
      { text: "Curl up", animal: "cat" },
      { text: "Run around", animal: "dog" },
      { text: "Hide", animal: "fox" },
      { text: "Nibble", animal: "hamster" },
      { text: "Stand tall", animal: "horse" },
    ],
  },
  {
    question: "What’s your favorite snack?",
    options: [
      { text: "Fish", animal: "cat" },
      { text: "Bones", animal: "dog" },
      { text: "Berries", animal: "fox" },
      { text: "Seeds", animal: "hamster" },
      { text: "Hay", animal: "horse" },
    ],
  },
];

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    cat: 0,
    dog: 0,
    fox: 0,
    hamster: 0,
    horse: 0,
  });
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<string>("");

  const handleAnswer = (animal: string) => {
    setScores((prev) => ({ ...prev, [animal]: prev[animal] + 1 }));
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const max = Math.max(...Object.values(scores));
      const topAnimals = Object.entries(scores)
        .filter(([, v]) => v === max)
        .map(([k]) => k);
      setResult(topAnimals[0]); // pick first in case of tie
      setFinished(true);
    }
  };

  const retake = () => {
    setCurrent(0);
    setScores({
      cat: 0,
      dog: 0,
      fox: 0,
      hamster: 0,
      horse: 0,
    });
    setFinished(false);
    setResult("");
  };

  if (finished) {
    return <QuizResult animal={result} onRetake={retake} />;
  }

  const { question, options } = questions[current];
  const shuffled = shuffle(options);

  return (
    <div className="w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">{question}</h2>
      <div className="flex flex-col gap-2">
        {shuffled.map((opt) => (
          <Button
            key={opt.text}
            variant="outline"
            onClick={() => handleAnswer(opt.animal)}
          >
            {opt.text}
          </Button>
        ))}
      </div>
    </div>
  );
}
