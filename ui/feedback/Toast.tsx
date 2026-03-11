"use client";

import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

export function Toast({ id, type, message, duration = 5000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const handleClose = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose(id);
    }, 300);
  }, [id, onClose]);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);

    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, id, handleClose]);

  const icons = {
    success: <CheckCircle className="h-5 w-5" />,
    error: <AlertCircle className="h-5 w-5" />,
    warning: <AlertTriangle className="h-5 w-5" />,
    info: <Info className="h-5 w-5" />,
  };

  const styles = {
    success: "bg-success/40 border-success text-success",
    error: "bg-destructive/40 border-destructive text-destructive",
    warning: "bg-amber-500/40 border-amber-500 text-amber-500",
    info: "bg-primary/40 border-primary text-primary",
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border-2 p-4 shadow-lg transition-all duration-300 ease-out ${styles[type]} ${isVisible && !isLeaving ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"} `}
    >
      <div className="shrink-0">{icons[type]}</div>

      <p className="flex-1 text-sm font-medium">{message}</p>

      <button
        onClick={handleClose}
        className="shrink-0 transition-opacity hover:opacity-70"
        aria-label="Cerrar"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
