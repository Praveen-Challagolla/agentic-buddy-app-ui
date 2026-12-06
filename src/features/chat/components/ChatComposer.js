function ChatComposer({ prompt, isSending, onPromptChange, onSubmit }) {
  return (
    <form className="composer" onSubmit={onSubmit}>
      <label className="visually-hidden" htmlFor="chat-prompt">
        Message Buddy AI
      </label>
      <textarea
        id="chat-prompt"
        className="composer__input"
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            onSubmit(event);
          }
        }}
        placeholder="Message Buddy AI..."
        rows={3}
        disabled={isSending}
      />
      <button
        className="composer__submit"
        type="submit"
        disabled={isSending || !prompt.trim()}
        aria-label={isSending ? "Sending message" : "Send message"}
      >
        {isSending ? "…" : "↑"}
      </button>
    </form>
  );
}

export default ChatComposer;
