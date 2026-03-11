import Message from "./Message";

export default function WritingIndicator() {
  return (
    <Message
      role="assistant"
      content={
        <span className="flex gap-1">
          <span className="animate-bounce [animation-delay:0ms]">.</span>
          <span className="animate-bounce [animation-delay:150ms]">.</span>
          <span className="animate-bounce [animation-delay:300ms]">.</span>
        </span>
      }
    />
  );
}
