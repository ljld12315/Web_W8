function ContactTopMenu({ contactCount }) {
  return (
    <div className="pane-top-menu">
      <div>
        <h3>Contacts</h3>
        <p>{contactCount} people</p>
      </div>
      <button type="button" aria-label="Add contact">
        +
      </button>
    </div>
  );
}

export default ContactTopMenu;
