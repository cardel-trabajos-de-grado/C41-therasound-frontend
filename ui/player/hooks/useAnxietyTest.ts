import { useToast } from "@/ui/feedback";
import { useState } from "react";
import { usePlayer } from "../PlayerProvider";

const STAI_QUESTIONS = [
  { id: 1, text: "Me siento calmado", inverted: false },
  { id: 2, text: "Me siento tenso", inverted: true },
  { id: 3, text: "Me siento angustiado", inverted: true },
  { id: 4, text: "Estoy relajado", inverted: false },
  { id: 5, text: "Me siento satisfecho", inverted: false },
  { id: 6, text: "Me siento preocupado", inverted: true },
] as const;

const SCALE = ["Para nada", "Un poco", "Bastante", "Muchísimo"] as const;

type Answers = Record<number, number>; // questionId → 1-4

function calculateScore(answers: Answers): number {
  const total = STAI_QUESTIONS.reduce((sum, q) => {
    const raw = answers[q.id] ?? 0;
    const score = q.inverted ? 5 - raw : raw;
    return sum + score;
  }, 0);
  // Normalizar de 6-24 a 0-100
  return Math.round(((total - 6) / 18) * 100);
}

export function useAnxietyTest(sessionId: string) {
  const toast = useToast();
  const { playlistCompletionRate } = usePlayer();

  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);

  const isComplete = STAI_QUESTIONS.every((q) => answers[q.id] !== undefined);

  const answer = (questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const submit = async () => {
    if (!isComplete) return;
    setSubmitting(true);
    try {
      const response = await fetch(`/api/listening-sessions/${sessionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completionRate: playlistCompletionRate,
          finalAnxietyLevel: calculateScore(answers),
          abandoned: playlistCompletionRate < 0.3,
        }),
      });

      if (response.ok) {
        toast.success("¡Gracias por compartir cómo te sientes!");
        return;
      }

      const errorData = await response.json();
      toast.error(
        errorData?.message ||
          "Hubo un error al guardar tus respuestas. Por favor, inténtalo de nuevo."
      );
    } catch (error) {
      toast.error("Hubo un error de algún tipo. Por favor, inténtalo de nuevo.");
      console.error("Error submitting anxiety test:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    questions: STAI_QUESTIONS,
    scale: SCALE,
    answers,
    answer,
    isComplete,
    submitting,
    submit,
  };
}
