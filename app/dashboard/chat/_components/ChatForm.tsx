'use client';
import { IChatMessage } from '@/models/chat/message.interface';
import { User } from '@/models/responses/auth-response.interface';
import { useToast } from '@/ui/feedback';
import { Textarea } from '@/ui/forms';
import { Action } from '@/ui/typography/Action';
import axios from 'axios';
import { Loader2, SendHorizonalIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import Message from './Message';

export default function ChatForm({ user }: { user: User }) {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [turns, setTurns] = useState<number>(3);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const [history, setHistory] = useState<IChatMessage[]>([
    {
      role: 'assistant',
      content:
        `¡Hola ${user.name.split(' ')[0]}! Soy TheraBot, tu asistente personal para ayudarte a encontrar la música perfecta según cómo te sientas. ` +
        `Puedes contarme sobre tu estado de ánimo, emociones o cualquier cosa que te gustaría expresar, y te recomendaré música personalizada para ti. ` +
        `Recuerda que tienes 3 turnos para interactuar conmigo hoy. ¡Estoy aquí para ayudarte a mejorar tu bienestar emocional a través de la música!`,
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    const messageText = textAreaRef.current?.value?.trim();

    if (!messageText || turns <= 0 || isLoading) return;

    const historyCopy: IChatMessage[] = [...history];
    const userMessage: IChatMessage = { role: 'user', content: messageText };

    setHistory((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Clear textarea immediately
    if (textAreaRef.current) {
      textAreaRef.current.value = '';
    }

    // Scroll to bottom after adding user message
    setTimeout(scrollToBottom, 100);

    try {
      const response = await axios.post('/api/chat', {
        history: historyCopy,
        message: messageText,
        remainingTurns: turns - 1,
      });

      const assistantMessage: IChatMessage = {
        role: 'assistant',
        content: response.data.data,
      };

      setHistory((prev) => [...prev, assistantMessage]);
      setTurns((prev) => prev - 1);
      // Scroll to bottom after adding assistant message
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      let errorMessage = 'Error al enviar el mensaje. Por favor, intenta de nuevo.';

      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || errorMessage;
      }

      toast.error(errorMessage);

      // Remove the user message if there was an error
      setHistory(historyCopy);
      setTurns((prev) => prev + 1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex h-full flex-col gap-8">
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto pr-2">
        {history.map((message, index) => (
          <Message key={index} role={message.role} content={message.content} />
        ))}

        {/* Writing Indicator */}
        {isLoading && (
          <div className="animate-fade-in flex items-start gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary">
              <span className="text-sm font-bold text-primary-foreground">TB</span>
            </div>
            <div className="max-w-[80%] rounded-lg border border-border bg-secondary px-4 py-3">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">
                  TheraBot está escribiendo...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex items-start gap-4 border-t border-border pt-4">
        <div className="flex-1">
          <Textarea
            ref={textAreaRef}
            rows={1}
            fullWidth
            placeholder="Escribe tu mensaje..."
            onKeyDown={handleKeyDown}
            disabled={turns <= 0 || isLoading}
          />
          {turns <= 0 && (
            <p className="mt-2 text-sm text-destructive">
              Has agotado tus turnos por hoy. Vuelve mañana para seguir chateando.
            </p>
          )}
        </div>
        <Action
          onClick={handleSubmit}
          disabled={turns <= 0 || isLoading}
          className="flex-shrink-0"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <SendHorizonalIcon className="h-5 w-5" />
          )}
        </Action>
      </div>
    </div>
  );
}
