import { getUserSession } from "@/lib/session";
import { ToastProvider } from "@/ui/feedback";
import ChatForm from "./_components/ChatForm";

export default async function ChatPage() {
  const { user } = await getUserSession();

  return (
    <div className="flex flex-1 flex-col pb-6">
      <h1 className="mb-4 text-2xl font-bold text-foreground">TheraBot</h1>
      <ToastProvider>
        <ChatForm user={user} />
      </ToastProvider>
    </div>
  );
}
