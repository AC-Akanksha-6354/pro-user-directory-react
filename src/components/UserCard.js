import React from 'react';

function UserCard({ user, deleteUser }) {
  return (
    <div className="user-card">
      <img 
        src={`https://robohash.org/${user.id}?set=set2`} 
        alt="user" 
        style={{ width: '100px', background: '#eee', borderRadius: '50%' }}
      />
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📍 {user.address.city}</p>

      <button 
        onClick={() => deleteUser(user.id)} 
        style={{
          marginTop: '10px', 
          backgroundColor: '#ff4d4d', 
          color: 'white', 
          border: 'none', 
          padding: '5px 10px', 
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Delete
      </button>
      
    </div>
  );
}


export default UserCard;