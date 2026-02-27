import { Modal, ModalBody, ModalFooter, ModalHeader } from "@/ui/feedback";
import { Checkbox } from "@/ui/forms/Checkbox";
import { Heading } from "@/ui/typography";
import { Action } from "@/ui/typography/Action";
import { EmbeddedSongType } from "@/utils/schemas/song";
import { useDislikeModal } from "../hooks";

interface SongDislikeReasonModalProps {
  currentSong: EmbeddedSongType;
  isOpen: boolean;
  onClose: () => void;
}

export function SongDislikeReasonModal({
  currentSong,
  isOpen,
  onClose,
}: SongDislikeReasonModalProps) {
  const { values, isValid, handleChange, onSubmit } = useDislikeModal(
    currentSong,
    onClose
  );

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalHeader onClose={onClose}>
          <Heading level={2} size={4}>
            Comparte tu Experiencia
          </Heading>
        </ModalHeader>
        <ModalBody className="flex flex-col gap-6 text-lg">
          <p>
            Cuéntanos por qué esta canción no fue para ti. Usaremos tu respuesta para
            personalizar mejor tus playlists terapéuticas.
          </p>

          <form className="flex flex-col gap-3 text-2xl">
            <legend className="sr-only">Razones para no gustar la canción</legend>

            <Checkbox
              name="dislikeSong"
              checked={values.song}
              onChange={(e) => handleChange("song", e.target.checked)}
              label={
                <>
                  No me gusta la canción{" "}
                  <strong className="underline">{currentSong.title}</strong>
                </>
              }
            />

            <Checkbox
              name="dislikeArtist"
              checked={values.artists}
              onChange={(e) => handleChange("artists", e.target.checked)}
              label={
                <>
                  No me gusta el artista{" "}
                  <strong className="underline">{currentSong.artist}</strong>
                </>
              }
            />

            {currentSong.genres.map((g, i) => (
              <Checkbox
                key={i}
                name={`dislikeGenre-${i}`}
                checked={values.genres.includes(g)}
                onChange={(e) =>
                  handleChange(
                    "genres",
                    e.target.checked
                      ? [...values.genres, g]
                      : values.genres.filter((genre) => genre !== g)
                  )
                }
                label={
                  <>
                    No me gusta el género <strong className="underline">{g}</strong>
                  </>
                }
              />
            ))}
          </form>
        </ModalBody>
        <ModalFooter>
          <Action
            as="button"
            variant="primary"
            disabled={!isValid}
            onClick={() => onSubmit()}
          >
            Confirmar
          </Action>
          <Action as="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Action>
        </ModalFooter>
      </Modal>
    </>
  );
}
