import { getUserSession } from "@/lib/session";
import { ToastProvider } from "@/ui/feedback";
import { Heading } from "@/ui/typography";
import { BotIcon } from "lucide-react";
import ChatForm from "./_components/ChatForm";

export default async function ChatPage() {
  const { user } = await getUserSession();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 md:max-h-[calc(100dvh-2rem)] lg:gap-8">
      <Heading size={2} icon={BotIcon}>
        TheraBot
      </Heading>
      <ToastProvider>
        <ChatForm user={user} />
      </ToastProvider>
    </div>
  );
}
