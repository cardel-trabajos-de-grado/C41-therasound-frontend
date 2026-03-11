"use client";

import { Modal, ModalBody, ModalFooter, useToast } from "@/ui/feedback";
import { Action, Heading } from "@/ui/typography";
import { Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteAccount() {
  const router = useRouter();
  const toast = useToast();
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleDeleteAccount = async () => {
    try {
      const response = await fetch("/api/user/delete-account", {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Cuenta eliminada exitosamente");
        router.push("/login");
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Error al eliminar la cuenta");
      }
    } catch (error) {
      console.error("Error al eliminar la cuenta:", error);
      toast.error("Error al eliminar la cuenta. Por favor, inténtalo de nuevo.");
    }
  };

  return (
    <>
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-transparent px-6 py-3 text-destructive/70 transition-colors hover:border-destructive hover:bg-destructive/10"
        onClick={() => setShowConfirmation(true)}
      >
        <Trash2Icon />
        Eliminar Cuenta
      </button>

      <Modal isOpen={showConfirmation} onClose={() => setShowConfirmation(false)}>
        <ModalBody>
          <Heading level={3} className="w-full text-lg font-semibold">
            ¿Estás seguro?
          </Heading>
          <p className="mt-4 text-lg text-muted-foreground">
            Esta acción no se puede deshacer. <br /> ¿Deseas eliminar tu cuenta?
          </p>
        </ModalBody>
        <ModalFooter>
          <Action as="button" variant="destructive" onClick={handleDeleteAccount}>
            Confirmar
          </Action>
          <Action
            as="button"
            variant="secondary"
            onClick={() => setShowConfirmation(false)}
          >
            Cancelar
          </Action>
        </ModalFooter>
      </Modal>
    </>
  );
}
