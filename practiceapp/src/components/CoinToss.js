import React, { useState } from 'react'

function CoinToss() {
    const [val,setVal] = useState(0)

    function flipLogic(){
        setVal(Math.floor(Math.random()*2))
        console.log("value",val)
    }


  return (
    <div>
      <div>
        <h1>Coin Toss Game</h1>
        <p>Heads (0r) Tail</p>
        {val === 0? 'Head' : 'tail' }
        <button onClick={flipLogic}>Toss</button>
      </div>
    </div>
  )
}

export default CoinToss
