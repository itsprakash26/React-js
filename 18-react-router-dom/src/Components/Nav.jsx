import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex justify-between py-6 px-14 bg-sky-700'>
      <h3 className='font-bold text-xl  capitalize animate-pulse'>Navbar</h3>
      <div className='flex items-center gap-8'>

      <Link to='/Home' >Home</Link>
      <Link to='/Contact' >Contact</Link>
      <Link to='/About' >About</Link>
      <Link to='/Product' >Product</Link>


      </div>
     </div>
  ) 
}

export default Nav
