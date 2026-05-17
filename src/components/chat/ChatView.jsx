import MessagesPane from "./MessagesPane.jsx";
import ThreadsPane from "./ThreadsPane.jsx";

function ChatView({
  threads,
  selectedThread,
  selectedThreadId,
  messages,
  unreadCount,
  onSelectThread,
  onSendMessage
}) {
  return (
    <div className="chat-view">
      <ThreadsPane
        threads={threads}
        selectedThreadId={selectedThreadId}
        unreadCount={unreadCount}
        onSelectThread={onSelectThread}
      />
      <MessagesPane
        selectedThread={selectedThread}
        messages={messages}
        onSendMessage={onSendMessage}
      />
    </div>
  );
}

export default ChatView;
