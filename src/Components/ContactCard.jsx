import React from "react";


const ContactCard = ({contact , ondelete , onEdit}) =>{
console.log(contact);

    
    return (
 <div className="card mb-1">
    <div className="card-body">
        <h5 className="card-title">{contact.name}</h5>
        <p className="card-text">
          <strong>Email:</strong> {contact.email} <br />
          <strong>Phone:</strong> {contact.phone}
        </p>
        <button className="btn btn-sm btn-primary me-2" onClick={()=> onEdit(contact)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={()=>ondelete(contact.id)} >Delete</button>
       
    </div>
 </div>
      );
};

export default ContactCard