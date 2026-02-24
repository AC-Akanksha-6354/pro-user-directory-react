import React, { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const deleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);
  };

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1 style={{color: '#333'}}>My Team Directory</h1>
      
      <input 
        type="text" 
        placeholder="Search by name..." 
        className="search-box"
        onChange={(e) => setSearchTerm(e.target.value)} 
      />

      <div className="user-grid">
        {filteredUsers.map(u => (
          <UserCard key={u.id} user={u} deleteUser={deleteUser}/>
        ))}
      </div>
    </div>
  );
}


export default App;