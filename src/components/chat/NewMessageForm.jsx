import { useState } from "react";

function NewMessageForm({ onSendMessage }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSendMessage(text);
    setText("");
  }

  return (
    <form className="new-message-form" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write a message"
        aria-label="New message"
      />
      <button type="submit">Send</button>
    </form>
  );
}

export default NewMessageForm;
