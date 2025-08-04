import React from 'react'
import './invitation.css'
function Invitation({user,accept,decline}) {
  return (
    <div className='card'>
        <div className='left'>
            <img src={user.image} alt={user.name}></img>
            <div className='info'>
                <h3>{user.name}</h3>
                <p>{user.role}</p>
                <span>{user.connections} mutual connections <br></br> {user.time}</span>
            </div>

        </div>
        <div className='right'>
            <button className='accept' onClick={()=>decline(user.id)}>✖</button>
            <button className='decline' onClick={()=>accept(user.id)}>✔</button>
        </div>
    </div>
  );
}

export default Invitation
