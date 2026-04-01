import React,{useState} from 'react'

function List() {
     const initialTasks =[
        {id:1,para:"rent amovie"},
        {id:2,para:"conform slot"},
        {id:3,para:'order fruit'},
        {id:4,para:"book table"}
    ]
    
    const [userList,setUserList] = useState(initialTasks)


    const handleDelete =(id) => {

    const  filterList = userList.filter(items => items.id !== id)
    setUserList(filterList)
    }



  return (
    <>
      <div>
        <h1>simple to do</h1>
      </div>

      <div>
        
        {userList.map((item) => (
            <div key={item.id} >
            <p>{item.para}</p>
             <button onClick={() => handleDelete(item.id)} > delete</button> 
            </div>
        ))}

      </div>
    </>
  )
}

export default List
