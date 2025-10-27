import React, { useState } from 'react';
import Header from '../Components/Header';
import AddContact from '../Components/AddContact';
import ContactsList from '../Components/ContactsList';

const Contacts = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "123-456-7890" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "987-654-3210" },
    { id: 3, name: "Alice Johnson", email: "alice@example.com", phone: "555-123-4567" },
    { id: 4, name: "Bob Marley", email: "bob@example.com", phone: "321-654-9870" },
    { id: 5, name: "Charlie Chaplin", email: "charlie@example.com", phone: "444-111-2222" },
    { id: 6, name: "David Miller", email: "david@example.com", phone: "666-777-8888" },
    { id: 7, name: "Eva Green", email: "eva@example.com", phone: "999-000-1111" },
    { id: 8, name: "Frank Castle", email: "frank@example.com", phone: "123-999-8888" },
    { id: 9, name: "Grace Hopper", email: "grace@example.com", phone: "222-333-4444" },
    { id: 10, name: "Hank Moody", email: "hank@example.com", phone: "777-555-3333" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingContact, setEditingContact] = useState(null); // null = add mode


  const handleAddContact = (newContact) => {
    const newId = Date.now();
    setContacts([...contacts, { id: newId, ...newContact }]);
    setShowForm(false);
  };

  const handleDel = (id) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleUpdateContact = (updatedContact) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact
      )
    );
  };

  const handleEdit = (contact) =>{
    setEditingContact(contact)
    setShowForm(true)
  }

  const toggleForm = () => {
    if (editingContact) {
      // cancel editing
      setEditingContact(null);
    }
    setShowForm(!showForm);
  };
  

  const filteredContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-3">
      <Header
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        editingContact = {editingContact}
        onToggleForm={toggleForm}
        
      />
     {showForm && <AddContact 
                    onAdd={handleAddContact}
                    onUpdate = {handleUpdateContact}
                    editingContact = {editingContact}
                    setEditingContact = {setEditingContact}
                    closeForm={() => {
                        setShowForm(false);         // ❗ hides the form
                        setEditingContact(null);    // ❗ resets edit mode if it was editing
                      }}
                     />}
{!showForm && (
  <ContactsList
    contacts={searchTerm ? filteredContacts : contacts}
    ondelete={handleDel}
    onEdit = {handleEdit}
  />
)}

    </div>
  );
};

export default Contacts;
