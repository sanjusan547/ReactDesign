import "./tabs.css";

import React from 'react'

function Tabs({activetab,setActivetab,}) {
   
  return (
    <div className="tabs">
        <button className={activetab==="received" ?"active":""}onClick={()=>(setActivetab("received"))}>Received</button>
        <button className={activetab==="sent" ?"active":""} onClick={()=>setActivetab("sent")}>Sent</button>
    </div>
    
    
  )

}

export default Tabs
