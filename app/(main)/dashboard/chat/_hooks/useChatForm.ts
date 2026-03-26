import { IChatMessage } from "@/models/chat/message.interface";
import { GeneratePlaylistResponse } from "@/models/playlists";
import { IUser } from "@/models/users/entities";
import { useToast } from "@/ui/feedback";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export interface IUseChatFormProps {
  user: IUser;
}

export function useChatForm({ user }: IUseChatFormProps) {
  const router = useRouter();
  const toast = useToast();

  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [turns, setTurns] = useState<number>(3);
  const [isWriting, setIsWriting] = useState(false);
  const [isGeneratingPlaylist, setIsGeneratingPlaylist] = useState(false);
  const [history, setHistory] = useState<IChatMessage[]>([
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
    {
      role: "assistant",
      content:
        `¡Hola ${user.name.split(" ")[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
  ]);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
    textAreaRef.current?.focus();
  };

  const handleMessageSubmission = async () => {
    const messageText = textAreaRef.current?.value?.trim();

    if (!messageText || isWriting) return;

    const historyCopy: IChatMessage[] = [...history];
    const userMessage: IChatMessage = { role: "user", content: messageText };

    setHistory((prev) => [...prev, userMessage]);
    setIsWriting(true);

    // Clear textarea immediately
    if (textAreaRef.current) {
      textAreaRef.current.value = "";
    }

    // Scroll to bottom after adding user message
    setTimeout(scrollToBottom, 100);

    try {
      const response = await axios.post("/api/chat", {
        history: historyCopy,
        message: messageText,
        remainingTurns: turns,
      });

      const assistantMessage: IChatMessage = {
        role: "assistant",
        content: response.data.data,
      };

      setHistory((prev) => [...prev, assistantMessage]);
      setTurns((prev) => prev - 1);
      // Scroll to bottom after adding assistant message
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      let errorMessage = "Error al enviar el mensaje. Por favor, intenta de nuevo.";

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      }

      toast.error(errorMessage);

      // Remove the user message if there was an error
      setHistory(historyCopy);
      setTurns((prev) => prev + 1);
    } finally {
      setIsWriting(false);
    }
  };

  const handleGeneratePlaylist = async () => {
    setIsGeneratingPlaylist(true);
    try {
      const response = await fetch("/api/playlists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversationHistory: history,
        }),
      });

      if (!response.ok) {
        throw new Error("Error al generar la playlist");
      }

      const data: GeneratePlaylistResponse = await response.json();

      router.push(`/playlists/${data.playlist.id}?sessionId=${data.sessionId}`);
    } catch (error) {
      console.error("Error generating playlist:", error);
      toast.error("Error al generar la playlist. Por favor, intenta de nuevo.");
    } finally {
      setIsGeneratingPlaylist(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleMessageSubmission();
    }
  };

  return {
    textAreaRef,
    containerRef,
    turns,
    isWriting,
    isGeneratingPlaylist,
    history,
    handleMessageSubmission,
    handleGeneratePlaylist,
    handleKeyDown,
  };
}
