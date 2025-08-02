import React, { useState } from 'react';
import ContactForm from './components/ContactForm';
import UserList from './components/UserList';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  return (
    <div className="App">
      <h1>Contact Cards App</h1>
      <ContactForm onAddUser={addUser} />
      <UserList users={users} />
    </div>
  );
}

export default App;