import React from "react"
import "./App.css";

const Randomnum =({number})=>{
    

    return(
        <>
        <div>
            {number !== null?number : "_"}

        </div>
        </>
    )
}
export default Randomnum