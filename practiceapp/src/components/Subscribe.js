import React,{useState} from 'react'


function Subscribe() {
const [isLogIn,setIsLogIn] = useState(false)
const[Subscribe,setSubscribe] = useState(false)




  return (
    <>
      <div>
        {!isLogIn?(
        <div>
            <h1>Welcome User</h1>
            <button onClick={()=>setIsLogIn(true)}>Log In</button>
        </div>
        ):
        !Subscribe?
        (<div>
            <h1> Please Subscribe</h1>
            <button onClick={()=>setSubscribe(true)}>Subcribe</button>
        </div>
        ):(
        <div>
          <h1>Thanks for subscribing!</h1>
          <button onClick={() => setSubscribe(false)}>Subcribed</button>
        </div>
        )}

       
      </div> 

      
    </>
  )
}

export default Subscribe
