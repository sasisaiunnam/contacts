// import React,{useState} from 'react'

// function Emoji() {

//     const[feedBack,setFeedBack] = useState(false) 
//     const [Emoji,setEmoji] = useState("")


//     function happy(event){
//         setEmoji(event)
//         setFeedBack(true)
//         console.log("emoji ",event)
//     }

//   return (
//     <>
//     <div style ={{padding:"30px"}}>
//     <div style={{padding:"40px"}}>
//         {!feedBack?
//        ( <div>
//             <p>How satisfied are you with our customer support performance</p>
//             <button onClick={() =>happy("😌")}>😔</button>
//             <button onClick={()=>happy("😊")}>😊</button>
//             <button onClick={()=>happy("😁")}>😁</button>
//         </div>):(
//             <div>
//                 <p>{Emoji}</p>
//                 <p>Thank You!</p>

//             </div>
//         )}
//     </div>
//     </div>
      
//     </>
//   )
// }
import React, { useState } from 'react'

function Emoji() {
    const [feedBack, setFeedBack] = useState(false) 
    const [emoji, setEmoji] = useState("")

    const mainContainerStyle = {
        backgroundColor: "#f0f2f5", 
        minHeight: "100vh",         
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif"
    };


    const cardStyle = {
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center"
    };

    function handleHappy(selected) {
        setEmoji(selected)
        setFeedBack(true)
    }

    return (
        <div style={mainContainerStyle}>
            <div style={cardStyle}>
                {!feedBack ? (
                    <div>
                        <h3>How satisfied are you with our performance?</h3>
                        <div style={{ marginTop: "20px" }}>
                            <button style={btnStyle} onClick={() => handleHappy("😔")}>😔</button>
                            <button style={btnStyle} onClick={() => handleHappy("😊")}>😊</button>
                            <button style={btnStyle} onClick={() => handleHappy("😁")}>😁</button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <p style={{ fontSize: "50px", margin: "10px 0" }}>{emoji}</p>
                        <h2 style={{ color: "#2d3436" }}>Thank You!</h2>
                        <p style={{ color: "#636e72" }}>We appreciate your feedback.</p>
                        <button 
                            onClick={() => setFeedBack(false)}
                            style={{ marginTop: "20px", cursor: "pointer" }}
                        >
                            Give another feedback
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

const btnStyle = {
    fontSize: "30px",
    background: "none",
    border: "none",
    cursor: "pointer",
    margin: "0 10px",
    transition: "transform 0.2s"
};

export default Emoji
