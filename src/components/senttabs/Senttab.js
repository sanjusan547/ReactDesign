import './senttab.css'
function Senttab({user,withdraw}) {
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
        <div className='withdraw'>
            <button className='decline' onClick={()=>withdraw(user.id)}>Withdraw</button>
        </div>
    </div>
  );
}

export default Senttab
