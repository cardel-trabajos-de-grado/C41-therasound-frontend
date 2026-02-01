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
      className={clsx("mt-4 text-center border-2 font-medium rounded-md p-4", {
        "text-success  border-success bg-success/20":
          !!successMessage && isSubmitted && !errorMessage,
        "text-destructive border-destructive bg-destructive/20":
          !!errorMessage && isSubmitted,
        "text-muted-foreground border-muted-foreground":
          isSubmitting && !isSubmitted,
      })}
    >
      {isSubmitted && <>{errorMessage || successMessage}</>}
      {isSubmitting && !isSubmitted && (
        <LoaderCircleIcon className="text-3xl animate-spin mx-auto" />
      )}
    </div>
  );
}
