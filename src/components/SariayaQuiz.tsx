"use client";

import { useMemo, useState } from "react";
import { quizQuestions } from "@/data/quiz";
import type { QuizTrail } from "@/types/content";

const trails: { id: QuizTrail | "all"; label: string }[] = [
  { id: "all", label: "All trails" },
  { id: "heritage", label: "Heritage" },
  { id: "agawan", label: "Agawan & food" },
  { id: "barangay", label: "Barangays" },
  { id: "civic", label: "Civic life" },
];

export function SariayaQuiz() {
  const [trail, setTrail] = useState<QuizTrail | "all">("all");
  const questions = useMemo(
    () =>
      trail === "all"
        ? quizQuestions
        : quizQuestions.filter((question) => question.trail === trail),
    [trail],
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const question = questions[index] ?? questions[0];

  function reset(nextTrail = trail) {
    setTrail(nextTrail);
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  function choose(choice: number) {
    if (picked !== null) return;
    setPicked(choice);
    if (choice === question.answer) setScore((value) => value + 1);
  }

  function next() {
    if (index === questions.length - 1) {
      setDone(true);
      return;
    }
    setIndex((value) => value + 1);
    setPicked(null);
  }

  return (
    <div className="editorial-panel p-5">
      <div className="mb-4 flex flex-wrap gap-2">
        {trails.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => reset(item.id)}
            className={`scene-chip ${trail === item.id ? "is-active" : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {done ? (
        <>
          <p className="section-index">Quiz complete</p>
          <h2 className="mt-2 font-serif text-3xl text-ink">
            {score} / {questions.length}
          </h2>
          <p className="mt-2 text-sm text-coconut">
            {score >= Math.ceil(questions.length * 0.6)
              ? "You know this part of the town’s public story well."
              : "Walk the matching pages, then try this trail again."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-4 rounded-full bg-banahaw px-4 py-2 text-sm text-parchment"
          >
            Try again
          </button>
        </>
      ) : (
        <>
          <p className="section-index">
            Question {index + 1} / {questions.length}
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink">{question.prompt}</h2>
          <div className="mt-4 grid gap-2">
            {question.choices.map((choice, choiceIndex) => {
              const selected = picked === choiceIndex;
              const correct = question.answer === choiceIndex;
              let style = "border-hairline bg-card hover:bg-parchment-deep/50";
              if (picked !== null && correct) style = "border-banahaw bg-banahaw/10";
              if (picked !== null && selected && !correct) {
                style = "border-terracotta bg-terracotta/10";
              }
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => choose(choiceIndex)}
                  className={`rounded-xl border px-3 py-2 text-left text-sm ${style}`}
                >
                  {choice}
                </button>
              );
            })}
          </div>
          {picked !== null ? (
            <div className="mt-4">
              <p className="text-sm text-coconut">{question.explain}</p>
              <button
                type="button"
                onClick={next}
                className="mt-3 rounded-full bg-terracotta px-4 py-2 text-sm text-white"
              >
                {index === questions.length - 1 ? "See score" : "Next question"}
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
