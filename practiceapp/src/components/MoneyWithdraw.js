import React,{useState}from "react"

function MoneyWithdraw(){
    const[balance, setBalance] = useState(2000)

    const handleWithdraw = (amount,)=>{
       (balance>=amount)?setBalance(prev=>prev=(prev-amount)) : alert("insufficient Funds")
    }

return(
    <>
    <div>
    <h1>Account</h1>
    <div>
        <p>Balance</p>
        <p>{balance}</p>
    </div>
    <div>
        <h2>withdraw</h2>
        <p>choose Sum (in Rupees)</p>
        <button onClick={()=>{handleWithdraw(50)}}>50</button>
        <button onClick={()=>{handleWithdraw(100)}}>100</button>
        <button onClick={()=>{handleWithdraw(200)}}>200</button>
        <button onClick={()=>{handleWithdraw(500)}}>500</button>
    </div>
    
    </div>
    </>
)
}
export default MoneyWithdraw