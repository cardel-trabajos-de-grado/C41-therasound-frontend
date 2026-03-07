"use client";

import { ISong } from "@/models/songs/song.interface";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { useState } from "react";
import { Modal, ModalBody, ModalFooter } from "../feedback";
import { Action, Heading } from "../typography";
import { PreferenceCard } from "./PreferenceCard";

interface PreferenceItemProps {
  item: string | ISong;
  variant: ContentType;
  type: PreferenceType;
  size?: "default" | "compact";
  onRemove?: () => void;
}
export function PreferenceItem({
  item,
  variant,
  type,
  size,
  onRemove,
}: PreferenceItemProps) {
  const title = typeof item === "string" ? item : item.title;
  const subtitle = typeof item === "string" ? undefined : item.artist;
  const section = type === "likes" ? "Me Gusta" : "No me Gusta";

  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <PreferenceCard
        title={title}
        subtitle={subtitle}
        type={type}
        variant={variant}
        onClick={() => setShowModal(true)}
        size={size}
        selected
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <ModalBody>
          <Heading level={4} className="mb-4">
            ¿Quieres eliminar {title} de tus preferencias de {section}?
          </Heading>
          <p>
            Al eliminar esta preferencia, ya no se tendrá en cuenta para personalizar tu
            experiencia en la plataforma. Puedes volver a agregarla en cualquier momento
            desde tus preferencias de contenido.
          </p>
        </ModalBody>

        <ModalFooter>
          <Action as="button" variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Action>
          <Action
            as="button"
            variant="destructive"
            onClick={() => {
              setShowModal(false);
              onRemove?.();
            }}
          >
            Eliminar
          </Action>
        </ModalFooter>
      </Modal>
    </>
  );
}
