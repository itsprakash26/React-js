import React, { useContext } from 'react'
import { ThemeDataContex } from '../context/ThemeContext';

const Button = () => {
    
    const [them,setThem] = useContext(ThemeDataContex)
        console.log("hello");

    const ChangeThem =()=>{
        setThem('dark')
        

        
    }
  return (
    <div>
      <button onClick={ChangeThem}>Change Them </button>
    </div>
  )
}

export default Button
