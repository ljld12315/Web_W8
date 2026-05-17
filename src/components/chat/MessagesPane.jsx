import MessageList from "./MessageList.jsx";
import MessageTopMenu from "./MessageTopMenu.jsx";
import NewMessageForm from "./NewMessageForm.jsx";

function MessagesPane({ selectedThread, messages, onSendMessage }) {
  return (
    <section className="messages-pane">
      <MessageTopMenu selectedThread={selectedThread} />
      <MessageList messages={messages} />
      <NewMessageForm onSendMessage={onSendMessage} />
    </section>
  );
}

export default MessagesPane;
