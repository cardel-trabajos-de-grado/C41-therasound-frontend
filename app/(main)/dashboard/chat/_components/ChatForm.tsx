"use client";

import { IUser } from "@/models/users/entities/user.interface";
import { Textarea } from "@/ui/forms";
import Overlay from "@/ui/Overlay";
import { Action } from "@/ui/typography/Action";
import { Loader2, SendHorizonalIcon, SparklesIcon } from "lucide-react";
import { useChatForm } from "../_hooks/useChatForm";
import Message from "./Message";
import WritingIndicator from "./WritingIndicator";

interface IChatFormProps {
  user: IUser;
}
export default function ChatForm({ user }: IChatFormProps) {
  const {
    textAreaRef,
    containerRef,
    turns,
    isWriting,
    isGeneratingPlaylist,
    history,
    handleMessageSubmission,
    handleGeneratePlaylist,
    handleKeyDown,
  } = useChatForm({ user });

  return (
    <>
      <div
        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-2"
        ref={containerRef}
      >
        {history.map((message, index) => (
          <Message key={index} role={message.role} content={message.content} />
        ))}

        {isWriting && <WritingIndicator />}
      </div>

      <div className="flex gap-4 border-t border-border py-4">
        {turns > 0 && (
          <>
            <Textarea
              ref={textAreaRef}
              name="chat-input"
              id="chat-input"
              rows={1}
              fullWidth
              placeholder="Escribe tu mensaje..."
              onKeyDown={handleKeyDown}
              disabled={isWriting}
              className="flex-1"
            />
            <Action
              onClick={handleMessageSubmission}
              disabled={isWriting}
              className="shrink-0"
            >
              {isWriting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <SendHorizonalIcon className="h-5 w-5" />
              )}
            </Action>
          </>
        )}
        {turns === 0 && (
          <Action
            variant="gradient"
            size="lg"
            className="w-full"
            onClick={handleGeneratePlaylist}
          >
            <SparklesIcon className="mr-2" />
            Generar Playlist
          </Action>
        )}
      </div>

      <Overlay show={isGeneratingPlaylist}>
        <div className="absolute top-1/2 left-1/2 -translate-1/2 text-center">
          <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin" />
          <p className="text-lg">Generando tu playlist...</p>
        </div>
      </Overlay>
    </>
  );
}
