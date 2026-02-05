import clsx from "clsx";
import { LoaderCircleIcon } from "lucide-react";

interface FormFeedbackProps {
  successMessage?: string;
  errorMessage?: string | null;
  isSubmitting?: boolean;
  isSubmitted?: boolean;
}

export default function FormFeedback({
  successMessage,
  errorMessage,
  isSubmitting,
  isSubmitted,
}: FormFeedbackProps) {
  const show = isSubmitted || isSubmitting;

  if (!show) return null;

  return (
    <div
      className={clsx("mt-4 rounded-md border-2 p-4 text-center font-medium", {
        "border-success bg-success/20 text-success":
          !!successMessage && isSubmitted && !errorMessage,
        "border-destructive bg-destructive/20 text-destructive":
          !!errorMessage && isSubmitted,
        "border-muted-foreground text-muted-foreground": isSubmitting && !isSubmitted,
      })}
    >
      {isSubmitted && <>{errorMessage || successMessage}</>}
      {isSubmitting && !isSubmitted && (
        <LoaderCircleIcon className="mx-auto animate-spin text-3xl" />
      )}
    </div>
  );
}
