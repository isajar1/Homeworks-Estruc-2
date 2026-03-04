import { useState, useEffect } from "react";
import type { Contact } from "./types";
import Loader from "./components/cargando";
import ContactForm from "./components/FormularioContacto";
import ContactList from "./components/ListaContactos";

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Simulación de carga inicial
  useEffect(() => {
    setTimeout(() => {
      setContacts([
        { id: 1, name: "Jhojan", phone: "3188406558" },
        { id: 2, name: "Camila", phone: "3112874743" },
      ]);

      setLoading(false);
    }, 2000);
  }, []);

  const addContact = (name: string, phone: string) => {
    const newContact: Contact = {
      id: Date.now(),
      name,
      phone,
    };

    setContacts((prev) => [...prev, newContact]);
  };

  const deleteContact = (id: number) => {
    setContacts((prev) =>
      prev.filter((contact) => contact.id !== id)
    );
  };

  return (
    <div>
      <h1>Gestor de Contactos</h1>

      {loading ? (
        <Loader />
      ) : (
        <>
          <ContactForm addContact={addContact} />
          <ContactList
            contacts={contacts}
            deleteContact={deleteContact}
          />
        </>
      )}
    </div>
  );
}

export default App;