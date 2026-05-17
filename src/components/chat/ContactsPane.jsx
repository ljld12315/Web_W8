import ContactList from "./ContactList.jsx";
import ContactTopMenu from "./ContactTopMenu.jsx";

function ContactsPane({ contacts, selectedContactId, onSelectContact }) {
  return (
    <aside className="contacts-pane">
      <ContactTopMenu contactCount={contacts.length} />
      <ContactList
        contacts={contacts}
        selectedContactId={selectedContactId}
        onSelectContact={onSelectContact}
      />
    </aside>
  );
}

export default ContactsPane;
