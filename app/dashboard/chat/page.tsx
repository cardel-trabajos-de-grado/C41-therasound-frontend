import { ToastProvider } from "@/ui/feedback";
import ChatForm from "./_components/ChatForm";
import { getSession } from "@/lib/auth";

export default async function ChatPage() {
  const { user } = await getSession();
  const lastConversation = null; // Placeholder for future logic
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-foreground">TheraBot</h1>
      <ToastProvider>
        <ChatForm user={user} />
      </ToastProvider>
    </div>
  );
}
