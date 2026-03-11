import { Modal, ModalBody } from "@/ui/feedback";
import { LikertInput } from "@/ui/forms";
import { Action, Heading } from "@/ui/typography";
import { HeartPulseIcon, Loader2Icon } from "lucide-react";
import { useAnxietyTest } from "../hooks/useAnxietyTest";

interface Props {
  sessionId: string;
  showModal: boolean;
  onClose: () => void;
}

export function AnxietyTest({ showModal, sessionId, onClose }: Props) {
  const { questions, scale, answers, answer, isComplete, submitting, submit } =
    useAnxietyTest(sessionId);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submit();
    onClose();
  };

  return (
    <Modal isOpen={showModal} onClose={onClose} size="lg">
      <ModalBody className="overflow-y-scroll">
        <div className="mb-6 space-y-4">
          <Heading size={4} level={2} icon={HeartPulseIcon}>
            ¿Cómo te sientes ahora?
          </Heading>
          <p className="text-muted-foreground">
            Antes de terminar, queremos saber cómo te encuentras después de escuchar tu
            playlist. Tómate un momento para responder estas preguntas — tus respuestas
            nos ayudan a entender si la música cumplió su propósito.
          </p>
        </div>
        {!submitting && (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {questions.map((question) => (
              <LikertInput
                key={question.id}
                name={`anxiety-question-${question.id}`}
                question={question.text}
                options={scale.map((label, index) => ({
                  label,
                  value: index + 1,
                }))}
                value={answers[question.id]}
                onChange={(value) => answer(question.id, value)}
                disabled={submitting}
              />
            ))}

            <div className="mt-2 flex justify-end gap-3">
              <Action as="button" type="button" variant="secondary" onClick={onClose}>
                Cancelar
              </Action>
              <Action as="button" type="submit" disabled={!isComplete || submitting}>
                {submitting ? "Guardando..." : "Enviar"}
              </Action>
            </div>
          </form>
        )}
        {submitting && (
          <div className="flex flex-col items-center justify-center gap-4 py-10">
            <Loader2Icon className="animate-spin text-4xl text-primary" size={48} />
            <p className="text-muted-foreground">Guardando tus respuestas...</p>
          </div>
        )}
      </ModalBody>
    </Modal>
  );
}
