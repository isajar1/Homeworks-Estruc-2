import type { Contact } from "../types";
import ContactItem from "./contacto";

interface Props {
  contacts: Contact[];
  deleteContact: (id: number) => void;
}

function ContactList({ contacts, deleteContact }: Props) {
  return (
    <div>
      {contacts.length === 0 ? (
        <p>No hay contactos</p>
      ) : (
        contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            deleteContact={deleteContact}
          />
        ))
      )}
    </div>
  );
}

export default ContactList;