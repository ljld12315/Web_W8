function ThreadList({ threads, selectedThreadId, onSelectThread }) {
  return (
    <ul className="thread-list">
      {threads.map((thread) => (
        <li key={thread.id}>
          <button
            type="button"
            className={thread.id === selectedThreadId ? "list-button active" : "list-button"}
            onClick={() => onSelectThread(thread.id)}
          >
            <span>{thread.title}</span>
            <small>{thread.preview}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ThreadList;
