"use client";

import { cn } from "@/utils/cn";
import clsx from "clsx";
import { XIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: ModalSize;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

export function Modal({
  isOpen,
  onClose,

  children,

  size = "md",
  closeOnOverlayClick = true,
  closeOnEscape = true,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (closeOnEscape && e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, closeOnEscape]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      firstElement?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  const sizeStyles: Record<ModalSize, string> = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] max-h-[95vh]",
  };

  return createPortal(
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/60 backdrop-blur-xs"
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className={clsx(
          "relative z-50 mx-4 max-h-[80vh] w-full overflow-y-auto rounded-xl border border-border bg-background shadow-2xl shadow-primary/25 duration-300",
          sizeStyles[size],
          size === "full" ? "overflow-auto" : ""
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

// Modal subcomponents for better composition
export function ModalHeader({
  children,
  showCloseButton = true,
  className = "",
  onClose,
}: {
  children: React.ReactNode;
  showCloseButton?: boolean;
  className?: string;
  onClose: () => void;
}) {
  return (
    <div
      className={clsx(
        "flex flex-wrap-reverse items-center justify-between border-b border-border p-6",
        className
      )}
    >
      {children}
      {showCloseButton && (
        <button
          onClick={onClose}
          className={clsx(
            "rounded-lg p-2 transition-all duration-200",
            "text-muted-foreground hover:text-foreground",
            "hover:bg-muted focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-card focus:outline-none",
            "ml-auto"
          )}
          aria-label="Close modal"
        >
          <XIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

export function ModalBody({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("px-6 py-8 text-foreground/80", className)}>{children}</div>
  );
}

export function ModalFooter({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-3",
        "border-t border-border bg-muted/20 p-6",
        className
      )}
    >
      {children}
    </div>
  );
}
