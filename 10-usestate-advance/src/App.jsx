import React, { useState } from 'react'

const App = () => {

// const [num, setnum] = useState({user:'aman' , age:20})
// const btnclick =() =>{
// setnum(prev => ({...prev,age:30,user:'Raju'}))


// }
const [num, setnum] = useState(20)

const btnclick =()=>{
  // setnum(num+1)
  //  setnum(num+1)
  //   setnum(num+1)
  
  setnum(prev=>(prev+1))
   setnum(prev=>(prev+1))
    setnum(prev=>(prev+1))
  
}
  return (
    <div>
      <h1>{num} </h1>
      <button onClick={btnclick}>click</button>
    </div>
  )
}

export default App
