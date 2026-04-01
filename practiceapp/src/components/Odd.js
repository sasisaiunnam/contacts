
import React,{ useState } from "react"

function Odd(){
    const[Store,setStore]=useState(0)

    const random = ()=>{
        const randomNum = Math.floor(Math.random() * 10) +1;
        setStore(prev=>prev+randomNum)
    }
     const oddFun = (Store%2!==0) ? "ODD" :"EVEN"

    return(
        <>
        <div style = {{textAlign:"center",background:"linear-gradient(to bottom,green,lightblue)"}}>
            <h1>Count {Store}</h1>
            <p>Count is {oddFun}</p>
            <button onClick={random}>increment</button>
            <p>increase by random number from 1 to 100</p>
        </div>
        </>
    )
}
export default Odd