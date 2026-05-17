function MessageTopMenu({ selectedThread }) {
  return (
    <div className="pane-top-menu message-top-menu">
      <div>
        <h3>{selectedThread.title}</h3>
        <p>{selectedThread.preview}</p>
      </div>
      <button type="button">Archive</button>
    </div>
  );
}

export default MessageTopMenu;
