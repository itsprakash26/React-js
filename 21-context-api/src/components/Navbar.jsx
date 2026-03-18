import React, { useContext } from 'react'
import Navbar2 from './Navbar2'
import  { ThemeDataContex } from '../context/ThemeContext'

const Navbar = () => {
  const [them] = useContext(ThemeDataContex)
  
  
 
  
  return (
    <div className={them}  >
        <h2>Home</h2>
    
      <Navbar2  />
    </div>
  )
}

export default Navbar
