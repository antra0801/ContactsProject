import React, { useState, useEffect } from "react";


const AddContact = ({onAdd , onUpdate , editingContact , setEditingContact , closeForm}) =>{

    const [contact , setcontact] = useState([
        { 
            id: null,
            name : '',
            email : '',
            phone : ''
        }
    ])

    const handleChange = (e) =>{
      
        setcontact({...contact , [e.target.name] : e.target.value})
        
      }
    
    console.log(editingContact);
    

    const handleSubmit = (e)=>{
        e.preventDefault();
       
        if(!contact.name || !contact.email || !contact.phone){
            alert("Please fill all the necessary details.")
        }
        // console.log(`${contact.name} ${contact.email} ${contact.phone}`);

        if (editingContact) {
            onUpdate(contact);         // If editing, call update
          } else {
            const newContact = { ...contact, id: Date.now() }; // Assign unique ID
            onAdd(newContact);
          }
        
          // Cleanup
          setcontact({ id: null, name: '', email: '', phone: '' });
          setEditingContact(null);
          closeForm(); 
    }

    useEffect(() => {
        if (editingContact) {
          setcontact(editingContact); // Pre-fill form
        } else {
          setcontact({ id: null, name: '', email: '', phone: '' }); // Reset for add mode
        }
      }, [editingContact]);


     console.log(contact);
     

    return (
        <div className="container mt-4">
          <h4> {editingContact? "Edit Contact" :"Add Contact"}</h4>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Name"
              name="name"
              value={contact.name || ''}
              onChange={handleChange}
            />
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email"
              name="email"
              value={contact.email || ''}
              onChange={handleChange}
            />
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Phone"
              name="phone"
              value={contact.phone || ''}
              onChange={handleChange}
            />
             <button className="btn btn-success me-2" type="submit">
                {editingContact ? "Update Contact" : "Add Contact"}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => {
                setEditingContact(null);
                closeForm();
            }}>
                Cancel
            </button>
          </form>
        </div>
      );
    };
    
    export default AddContact;