import React from 'react'

const App = () => {

const submit=(ee)=>{
  ee.preventDefault()
  console.log('submited');
  
}


  return (
    <div>
      <form onSubmit={
        (ee)=>{
          submit(ee)
        }
      }>
        <input type="text" placeholder='Enter Your Name' />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
