import React, { useContext } from 'react'
import { ThemeDataContex } from '../context/ThemeContext'

const Navbar2 = () => {

  const [them,setThem] = useContext(ThemeDataContex)
  
  return (
    <div className='nav2'>
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      <h4>Services</h4>
      <h4>{them}</h4>

      
     
    </div>
  )
}

export default Navbar2
