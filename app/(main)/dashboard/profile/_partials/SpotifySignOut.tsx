"use client";

import { ISpotifyProfileReq } from "@/models/spotify/requests";
import { Modal, ModalBody, ModalFooter, useToast } from "@/ui/feedback";
import { SpotifyIcon } from "@/ui/icons/SpotifyIcon";
import { Action, Heading } from "@/ui/typography";
import { Loader2Icon, LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function SpotifySignOut() {
  const router = useRouter();
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [spotifyProfile, setSpotifyProfile] = useState<ISpotifyProfileReq | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/spotify/logout");
      if (!response.ok) throw new Error("Failed to log out from Spotify");
      setSpotifyProfile(null);
      router.push("/api/spotify/auth");
    } catch (error) {
      console.error("Error during Spotify logout:", error);
      toast.error("Error al cerrar sesión de Spotify");
    }
  };

  useEffect(() => {
    async function fetchSpotifyProfile() {
      if (spotifyProfile) {
        setLoading(false);
        return;
      }
      try {
        const response = await fetch("/api/spotify/profile");
        if (!response.ok) throw new Error("Failed to fetch Spotify profile");
        const data = await response.json();
        setSpotifyProfile(data);
      } catch (error) {
        console.error("Error fetching Spotify profile:", error);
        router.push("/api/spotify/auth");
      } finally {
        setLoading(false);
      }
    }

    fetchSpotifyProfile();
  }, [router, spotifyProfile]);

  return (
    <>
      <div className="flex items-center gap-4 border-b border-border px-6 py-3 text-foreground transition-colors last:border-0">
        <div className="flex flex-1 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1DB954]/15">
            {loading && <Loader2Icon className="animate-spin" />}
            {spotifyProfile && <SpotifyIcon />}
          </div>

          {loading && (
            <div className="w-full flex-1 animate-pulse">
              <div className="mb-2 h-3 rounded-full bg-foreground/10"></div>
              <div className="h-2 max-w-1/2 rounded-full bg-foreground/10"></div>
            </div>
          )}
          {spotifyProfile && (
            <div>
              <p className="text-sm font-medium text-foreground">
                {spotifyProfile.display_name}
              </p>
              <p className="text-xs text-muted-foreground">{spotifyProfile.email}</p>
            </div>
          )}
        </div>

        {spotifyProfile && (
          <Action
            as="button"
            variant="outline"
            size="sm"
            className="-mr-2 ml-auto gap-2 border-destructive/40 bg-transparent px-2 text-destructive hover:bg-destructive/10 hover:text-destructive focus:ring-destructive/40"
            onClick={() => setShowConfirm(true)}
          >
            <LogOutIcon className="h-4 w-4" />
          </Action>
        )}
      </div>

      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)}>
        <ModalBody>
          <Heading level={3} className="mb-4">
            ¿Cerrar sesión de Spotify?
          </Heading>
          <p className="mb-6 text-sm text-muted-foreground">
            Al desconectarte, deberás vincular una cuenta de Spotify Premium de inmediato
            para seguir reproduciendo música en TheraSound. Sin ella, no podrás acceder al
            reproductor ni generar nuevas playlists.
          </p>
        </ModalBody>
        <ModalFooter>
          <Action variant="secondary" onClick={() => handleLogout()}>
            Desconectar
          </Action>
          <Action variant="primary" onClick={() => setShowConfirm(false)}>
            Cancelar
          </Action>
        </ModalFooter>
      </Modal>
    </>
  );
}
