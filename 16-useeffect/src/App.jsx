import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [num, setnum] = useState(0)
  const [num2, setnum2] = useState(100)


useEffect(function(){
  console.log('use effect is running....');
  
},[num])


  return (
    <div className=' h-screen bg-black'>
      <h1 className=' text-white'> num {num}</h1>
      <h1 className=' text-white'>num2 {num2} </h1>
      
      <button onClick={() => setnum(num + 1)}
      onMouseEnter={()=> setnum2(num2 + 10)}
       className='bg-blue-500 text-white px-4 py-2 rounded'>Click me</button>
    </div>
  )
}

export default App
