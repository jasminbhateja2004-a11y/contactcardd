import React from 'react';

const ContactCard = ({ name, email }) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
};

export default ContactCard;