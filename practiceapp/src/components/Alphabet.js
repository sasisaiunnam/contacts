import React,{useState} from "react"

function AlphabetSearch(){
    const [Text,setText] = useState("")

    const lettersTexted =(event)=>{
        setText(event.target.value)

    }

    return(
        <>
        <div style={{display:"flex",
        flexDirection:"column",
        justifyContent:"flex-start",alignItems:"center",
        background:"linear-gradient(to right,green,lightblue)",width:"500px",
        padding:"15px"}}>
            <h1>Calculate the letters you entered</h1>
            <h4>enter the phrase</h4>
            <input type="text" placeholder="enter" value={Text} onChange={lettersTexted}/>
            <div>Number of letters:{Text.length}</div>
        </div>
        </>
    )

}
export default AlphabetSearch