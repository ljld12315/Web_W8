function ContactDetail({ contact }) {
  if (!contact) return null;

  return (
    <section className="contact-detail">
      <h3>Contact Detail</h3>
      <p>Name: {contact.name}</p>
      <p>Role: {contact.role}</p>
      <p>Email: {contact.email}</p>
      <p>Status: {contact.status}</p>
    </section>
  );
}

export default ContactDetail;
