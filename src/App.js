
import { useState,useEffect } from 'react';
import './App.css';
import Header from './components/header/header';
import Tabs from './components/tabs/tabs';
import Invitation from './components/invitation/invitation';
import Filtertab from './components/filtertabs/Filtertab';
import Senttab from './components/senttabs/Senttab'


function App() {
  const [activetab,setActivetab]=useState("received")
  const [filtertab,setFiltertab]=useState("all")
   const [users,setUsers] = useState([
    {
    id:1,
    name: "Reshma Rajev",
    role: "UI/UX Designer",
    connections: 2,
    time: "1 week ago",
    image: "/images/image1",
    type:"people"
  },
  {
    id:2,
    name: "Arun Kumar",
    role: "Frontend Developer",
    connections: 3,
    time: "2 days ago",
    image: "./images/image3.jpeg",
    type:"people"
  },
  {
    id:3,
    name: "Ram Sharma",
    role: "Graphic Designer",
    connections: 4,
    time: "5 days ago",
    image: "/images/image4.jpeg"
  },
  {
    id:4,
    name: "Vignesh R",
    role: "Backend Developer",
    connections: 1,
    time: "3 weeks ago",
    image: "/images/image5.jpeg"
  },
  {
    id:5,
    name: "Raj Menon",
    role: "Project Manager",
    connections: 5,
    time: "2 hours ago",
    image: "/images/image7.jpeg"
  }
]);

const [sentUsers, setSentUsers] = useState([
    {
      id: 1,
      name: "Silpa Mariya",
      type: "people",
      role: "Customer Service Executive",
      date: "Sent today",
      connections:2,
      time:"2 hours ago",
      image:"/images/image9.avif"
    },
    {
      id: 2,
      name: "Vedic Pachat",
      type: "people",
      role: "Digital Marketing Executive",
      date: "4 days ago",
      connections:5,
      time:"1 hour ago",
      image:"images/image 8.jpeg"
    },
    {
      id: 3,
      name: "Akash K",
      type: "people",
      role: "UI/UX Designer",
      date: "1 week ago",
      connections:1,
      time:"3 hours ago",
      image:"/images/image10.avif"
    }
  ]);
//for withdraw button
const handlewithdraw=(id)=>{
  setSentUsers((prevUsers)=>{
  return  prevUsers.filter((user)=>user.id !==id)
  })
  alert("withdraw successfully")
}
//for accept & decline
const handleaccept=(id)=>{
  setUsers(users?.filter((user)=>user.id!==id))
  alert("invitation accepted")
}
const handledecline=(id)=>{
  setUsers((prevUsers)=>{
  return prevUsers.filter((user)=>user.id !== id)
})
alert("invitation declined");
};
  const data=activetab==="received"? users:sentUsers;
  const allcount=data?.length||0;
  const peoplecount=data.filter(user=>user.type==="people").length;
  

  const filters=data.filter(user=>{
    if (filtertab==="people") return user.type==="people";
    return true;


  })
  
  console.log(filters)
  useEffect(()=>{
    if (activetab==="sent"){
      setFiltertab("people")
    }
  },[activetab])
  return (
    <div className="App">
      <Header/>
      <Tabs activetab={activetab} setActivetab={setActivetab}/>
      <Filtertab filtertab={filtertab} setFiltertab={setFiltertab} allcount={allcount} peoplecount={peoplecount} activetab={activetab}/>
      {filters.length===0?(
        <p style={{ textAlign: "center", padding: "10px", color: "gray" }}>
          No invitations
        </p>
      ):
      (filters.map((User,index)=>
        activetab==="received"?(
      <Invitation key={index} user={User} accept={handleaccept} decline={handledecline}/>
        ):(
          <Senttab key={index} user={User} withdraw={handlewithdraw}/>
        )
      ))}
   
    </div>
    
  );
};

export default App;
