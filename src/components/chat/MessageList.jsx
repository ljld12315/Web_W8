function MessageList({ messages }) {
  return (
    <ul className="message-list">
      {messages.map((message) => (
        <li key={message.id} className={message.own ? "message own" : "message"}>
          <div>
            <strong>{message.author}</strong>
            <span>{message.time}</span>
          </div>
          <p>{message.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default MessageList;
