import React from 'react'
import './Filtertab.css'
function Filtertab({filtertab,setFiltertab,allcount,peoplecount,activetab}) {
  return (
    <div className='filter-tabs'>
        { activetab==="received"?(<button className={filtertab==="all"?"active":""} onClick={()=>setFiltertab("all")}>All{allcount>0?`(${allcount})`:""}</button>):""}    
        <button className={filtertab==="people"?"active":""} onClick={()=>setFiltertab("people")}>People{peoplecount>0?`(${peoplecount})`:""}</button>
    </div>
  )
}

export default Filtertab
