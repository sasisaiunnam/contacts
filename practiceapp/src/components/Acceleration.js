import React,{useState} from "react"

function Acceleration (){
    const[Accel,setAccel]=useState(0)

    const accelInc=()=>{
        if(Accel>=200){
            alert("Excceded speed limit")
        }
        setAccel(prev =>prev=prev+10)
        console.log("inc",Accel)

    }
    const accelBr =()=>{
        if(Accel===0){
           return alert("Excceded speed limit")
            
        }
        setAccel(prev => (prev-10) )
    }

    
    return(
        <>
        <div style={{color:"white",backgroundColor:"black",width:"550px",textAlign:"center"}}> 
            <h1>SpeedoMeter</h1>
        <img style={{height:"300px"}} src="https://resources.servicemycar.com/upimages/blogs/car-acceleration-sluggish-20231228034153.webp" alt="img"/>
            <h2>speed is {Accel} rpm</h2>
            <button onClick={accelInc}>Accelerate</button>
            <button onClick={accelBr}>Break</button>
        </div>
        </>
    )
}
export default Acceleration