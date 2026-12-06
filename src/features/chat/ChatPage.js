import { useState } from "react";
import ChatComposer from "./components/ChatComposer";
import MessageList from "./components/MessageList";
import { sendChatMessage } from "./services/chatApi";
import "./ChatPage.css";

function ChatPage() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const submittedPrompt = prompt.trim();

    if (!submittedPrompt || isSending) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", content: submittedPrompt },
    ]);
    setPrompt("");
    setError("");
    setIsSending(true);

    try {
      const answer = await sendChatMessage(submittedPrompt);
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: answer },
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="chat-page">
      <section className="chat" aria-label="Buddy AI chat">
        <header className="chat__header">
          <p>Ask a question to get started.</p>
        </header>

        <MessageList messages={messages} />

        {error && (
          <p className="chat__error" role="alert">
            {error}
          </p>
        )}

        <ChatComposer
          prompt={prompt}
          isSending={isSending}
          onPromptChange={setPrompt}
          onSubmit={handleSubmit}
        />
      </section>
    </main>
  );
}

export default ChatPage;
