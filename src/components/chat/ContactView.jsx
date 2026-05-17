import ContactDetail from "./ContactDetail.jsx";
import ContactsPane from "./ContactsPane.jsx";

function ContactView({ contacts, selectedContact, selectedContactId, onSelectContact }) {
  return (
    <div className="contact-view">
      <ContactsPane
        contacts={contacts}
        selectedContactId={selectedContactId}
        onSelectContact={onSelectContact}
      />
      <ContactDetail contact={selectedContact} />
    </div>
  );
}

export default ContactView;
