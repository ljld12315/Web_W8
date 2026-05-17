function ThreadTopMenu({ unreadCount }) {
  return (
    <div className="pane-top-menu">
      <div>
        <h3>Threads</h3>
        <p>{unreadCount} unread</p>
      </div>
      <button type="button" aria-label="Create thread">
        +
      </button>
    </div>
  );
}

export default ThreadTopMenu;
