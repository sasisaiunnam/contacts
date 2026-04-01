
import React,{useState} from "react"

function FruitCount(){
    const [Mango,setMango] = useState(0)
    const [Banana,setBanana]=useState(0)

    const mangoCount =()=>{
        setMango(prev=>(prev+1))
    }
    const bananaCount= ()=>{
        setBanana(prev=>(prev+1))
    }


    return(
        <>
        <div style={{display:"flex",justifyContent:"center",
            width:"",padding:"20px",textAlign:"center",backgroundColor:"orange"}}>
            <div style={{height:"300px"}}>
                <h2>Bob ate {Mango} mangoes {Banana} bananas</h2>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4b2poUxUB_8XCvUQd3mhq1oa6WNWgSv2qwA&s" alt="img"/>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4b2poUxUB_8XCvUQd3mhq1oa6WNWgSv2qwA&s" alt="img"/>
                <div >
                <button onClick={mangoCount}>Eat Mango</button>
                <button onClick={bananaCount}>Eat Banana</button>
                <button onClick={()=>{setMango(0);setBanana(0)}}>reset</button>
                </div>
            </div>
        </div>
        </>
    )
}
export default FruitCount