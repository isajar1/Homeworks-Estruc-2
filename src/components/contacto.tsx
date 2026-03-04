import type { Contact } from "../types";

interface Props {
  contact: Contact;
  deleteContact: (id: number) => void;
}

function ContactItem({ contact, deleteContact }: Props) {
  return (
    <div>
      <strong>{contact.name}</strong> - {contact.phone}
      <button onClick={() => deleteContact(contact.id)}>
        Eliminar
      </button>
    </div>
  );
}

export default ContactItem;