function ContactList({ contacts, selectedContactId, onSelectContact }) {
  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <li key={contact.id}>
          <button
            type="button"
            className={contact.id === selectedContactId ? "list-button active" : "list-button"}
            onClick={() => onSelectContact(contact.id)}
          >
            <span>{contact.name}</span>
            <small>{contact.role}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
