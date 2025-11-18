import { useState, useEffect } from "react";


export default function Form() {
  const [FirstName, setfirstName] = useState('')
  const [LastName, setLastName] = useState('')

  // useEffect(() => {
    
 
    
  // }, [])
  
  // let firstName = '';
  // let lastName = '';
  // let value = ''

     function handleFirstNameChange(e) {
      
    setfirstName(e.target.value) ;
    

  }

  function handleLastNameChange(e) {
    setLastName(e.target.value);
  }

  function handleReset() {
    setfirstName('')
    setLastName('')
  }
// onSubmit={e => e.preventDefault()}
  return (
    <form onSubmit={e => e.preventDefault()}>
      <input
        placeholder="First name"
        value={FirstName}
        onChange={handleFirstNameChange}
      />
      <input
        placeholder="Last name"
        value={LastName}
        onChange={handleLastNameChange}
      />
      <h1>Hi, {FirstName} {LastName}</h1>
      <button onClick={handleReset}>Reset</button>
      
    </form>
  );
}
