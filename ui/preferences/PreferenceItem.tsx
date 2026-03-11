"use client";

import { Song } from "@/models/songs/song.interface";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { useState } from "react";
import { Modal, ModalBody, ModalFooter } from "../feedback";
import { Action, Heading } from "../typography";
import { PreferenceCard } from "./PreferenceCard";

interface PreferenceItemProps {
  item: string | Song;
  variant: ContentType;
  type: PreferenceType;
  size?: "default" | "compact";
  selected: boolean;
  onConfirm?: () => void;
}
export function PreferenceItem({
  item,
  variant,
  type,
  size,
  selected,
  onConfirm,
}: PreferenceItemProps) {
  const title = typeof item === "string" ? item : item.title;
  const subtitle = typeof item === "string" ? undefined : item.artists.join(", ");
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
        selected={selected}
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <ModalBody>
          <Heading level={4} className="mb-4">
            ¿Quieres {selected ? "eliminar" : "agregar"} {title} {selected ? "de" : "a"}{" "}
            tus preferencias de {section}?
          </Heading>
          <p>
            Al {selected ? "eliminar" : "agregar"} esta preferencia,{" "}
            {selected ? "ya no se" : "se"} tendrá en cuenta para personalizar tu
            experiencia en la plataforma. Puedes{" "}
            {selected ? "volver a agregarla" : "agregarla"} en cualquier momento desde tus
            preferencias de contenido.
          </p>
        </ModalBody>

        <ModalFooter>
          <Action as="button" variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Action>
          <Action
            as="button"
            variant={selected ? "destructive" : "primary"}
            onClick={() => {
              setShowModal(false);
              onConfirm?.();
            }}
          >
            {selected ? "Eliminar" : "Agregar"}
          </Action>
        </ModalFooter>
      </Modal>
    </>
  );
}
