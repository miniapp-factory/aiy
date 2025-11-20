"use client";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

export default function QuizResult({
  animal,
  onRetake,
}: {
  animal: string;
  onRetake: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl font-bold">You are most like a {animal}!</h2>
      <img
        src={`/${animal}.png`}
        alt={animal}
        width={200}
        height={200}
        className="rounded-md"
      />
      <Share text={`I am a ${animal}! Check out the quiz: ${url}`} />
      <Button onClick={onRetake}>Retake Quiz</Button>
    </div>
  );
}
