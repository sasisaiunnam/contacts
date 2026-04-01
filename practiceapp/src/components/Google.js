import React, { useState } from 'react'

function Google() {

  const [searchItems,setSearchItems] = useState('')
  const [isHoved,setIsHovered] = useState(false)

  const data = [{name:"doe"},{name:"foe"},{name:"doq"}]

function dataHover (){
  setIsHovered(true)
 
}


const displayData = searchItems ===""? data:
  data.filter(item =>item.name.toLowerCase().includes(searchItems.toLowerCase(item)))
  
  
 


    return(
      <>
      <div>
        <input type='text' value={searchItems} onChange={(e) =>setSearchItems(e.target.value) }
  // onFocus={() => setIsHovered(true)}
  // onBlur={() => setIsHovered(false)}
 onClick={dataHover}
 onMouseLeave={() => dataHover(false)}/>

    <div 
        onMouseEnter={() =>dataHover(true)}
        onMouseLeave={() => dataHover(false)}>

         { isHoved&&displayData.map((value,index) => (<div key={index} onClick={() => setSearchItems(value.name) }>{value.name}</div>
         )

         )}
    </div>
        
      </div>
      </>

    )
  }

export default Google

