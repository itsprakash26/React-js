import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

const submit=(ee)=>{
  ee.preventDefault()
  console.log('form submited by',title);
  
  settitle('')
  
}
  return (
    <div>
      <form onSubmit={
        (ee)=>{
          submit(ee)
        }
      }>
        <input type="text" placeholder='Enter Your Name'
        value={title}
        onChange={(ee)=>{
          settitle(ee.target.value);
          

          
          
        }} />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
