import ThreadList from "./ThreadList.jsx";
import ThreadTopMenu from "./ThreadTopMenu.jsx";

function ThreadsPane({ threads, selectedThreadId, unreadCount, onSelectThread }) {
  return (
    <aside className="threads-pane">
      <ThreadTopMenu unreadCount={unreadCount} />
      <ThreadList
        threads={threads}
        selectedThreadId={selectedThreadId}
        onSelectThread={onSelectThread}
      />
    </aside>
  );
}

export default ThreadsPane;
