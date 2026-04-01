import React,{useState} from 'react'

function Show() {
    const [showFirstName,setShowFirstName] = useState(false)
    const [lastName,setLastName] = useState(false)

    const name = "Sasi"
    const surname = "Unnam"

function firstToggle(){
 setShowFirstName(prev => !prev)
}

function lastToggle(){
    setLastName(prev => !prev)
}
  return (
    <div>
      <div style={{padding:"50px",backgroundColor:showFirstName ? "lightgreen" : "transparent"}}>
        <h1>Show /hide</h1>
        <div>
            <button onClick={firstToggle}>Show/Hide First Name</button>

             <p style={{
            backgroundColor: showFirstName ? "lightgreen" : "transparent",
            padding: "8px"}}>
              {showFirstName ? name : null }</p>

        </div>
        <div>
             <button onClick={lastToggle}>Show/Hide Last Name</button>
             <p style={{
            backgroundColor: lastName ? "lightgreen" : "transparent",
            padding: "8px"
          }}>{lastName ? surname : null}</p>
        </div>
        </div>
      
    </div>
  )
}

export default Show
