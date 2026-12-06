function MessageList({ messages }) {
  return (
    <ol className="message-list" aria-live="polite">
      {messages.map((message, index) => (
        <li
          className={`message message--${message.role}`}
          key={`${message.role}-${index}`}
        >
          <p>{message.content}</p>
        </li>
      ))}
    </ol>
  );
}

export default MessageList;
