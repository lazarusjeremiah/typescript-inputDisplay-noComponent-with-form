import { useState } from 'react'
import "./App.css"

const App = () => {

  const [ inputValue, setInputValue ] = useState<string>("");
  const [ displayValue, setDisplayValue] = useState<string>("");

  const handleClick = (e: React.FormEvent) => {
    setDisplayValue(inputValue)
    setInputValue('');
    e.preventDefault();
  }

  const handleDelete = () => {
    setDisplayValue("")
  }

  return (
    <>
    <form className='input' onSubmit={(e) => {
      handleClick(e);
      }}>
   <input 
     type='input' 
     value={inputValue} 
     onChange={(e) => setInputValue(e.target.value)} 
     placeholder='Enter a task' 
     className='input_box' 
   />
   <button 
    className="input_submit" 
    type="submit"
   >
     Go
   </button>
 </form>

  <div className='display'>
    {displayValue}
    <button className='delete' onClick={handleDelete}>Delete</button>
  </div>
  </>
  )
}

export default App;