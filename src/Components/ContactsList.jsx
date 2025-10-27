import React, { useState } from 'react';
import ContactCard from './ContactCard';





  const ContactsList = ({contacts , ondelete , onEdit}) => {
    
    return (
      <div className="container mt-4">
        <h4>Saved Contacts</h4>
        <div className="row">
          {
            contacts.map((contact) => (
              <div className="col-md-12" key={contact.id}>         
                <ContactCard contact={contact} ondelete = {ondelete} onEdit={onEdit}/>
              </div>
            ))
          }
        </div>
      </div>
    );
  };
  

export default ContactsList;
