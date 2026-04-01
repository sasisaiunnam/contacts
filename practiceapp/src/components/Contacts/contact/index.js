import {v4 as uuidv4} from 'uuid';
import { useState } from 'react';

import './App.css';
import ContactItem from './components/ContactItem';

const initailConatctList = [
  {id:uuidv4(),
    name : 'Ram',
    number : '9999988888', 
    isFavourite : false
  },
  {id:uuidv4(),
    name : 'Pavan',
    number : '8888866666', 
    isFavourite : true
  },
  {id:uuidv4(),
    name : 'Nikhil',
    number : '9999955555', 
    isFavourite : false
  }
]

function App() {
  const [contactList, setContactList] = useState(initailConatctList);
  const [name, setName] = useState("");
  const [number, setMobile] = useState("");

  const isFavouriteId = id =>{
    setContactList(preState =>(
      preState.map(eachValue =>(
        id === eachValue.id ? { ...eachValue, isFavourite: !eachValue.isFavourite } : eachValue
      ))
    ))
  }

  const addContact = (event) =>{
    event.preventDefault();

    const newContact = {
      id : uuidv4(),
      name ,
      number,
      isFavourite : false
    }
    setContactList(preValue => [...preValue, newContact])
    setName("")
    setMobile("")
  }
  return (
      <div className="app-container">
      <div className="responsive-container">
        <h1 className="heading">Contacts</h1>

        <form className="contact-form-container" onSubmit={addContact}>
          <input
            className="input"
            placeholder="Name"
            value={name}
            onChange={e=>setName(e.target.value)}
          />

          <input
            className="input"
            placeholder="Mobile Number"
            value={number}
            onChange={e=>setMobile(e.target.value)}
          />

          <button type="submit" className="button">
            Add Contact
          </button>
        </form>

        <ul className="contacts-table">
          <li className="table-header">
            <p className="table-header-cell name-column">Name</p>
            <hr className="separator" />
            <p className="table-header-cell">Mobile Number</p>
          </li>
          {contactList.map(eachContact=>(
            <ContactItem
            key = {eachContact.id}
            contactDetails = {eachContact}
            isFavouriteId = {isFavouriteId}
            />
          ))}
        </ul>
        </div>
        </div>
  );
}

export default App;