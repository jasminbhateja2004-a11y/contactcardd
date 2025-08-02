import React from 'react';
import ContactCard from './ContactCard';

const UserList = ({ users }) => {
  return (
    <div className="user-list">
      {users.map((user, index) => (
        <ContactCard key={index} name={user.name} email={user.email} />
      ))}
    </div>
  );
};

export default UserList;