import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='bg-cyan-900 px-8 py-5 text-white flex items-center justify-between'>
      <h2 className='text-2xl font-bold'>Web Page</h2>

      <div className='flex gap-8'>

        <Link className='font-medium' to='/Home' >Home</Link>
        <Link className='font-medium' to='/Contact' >Contact</Link>
        <Link className='font-medium' to='/About' >About</Link>
        <Link className='font-medium' to='/Product' >Product</Link>
        <Link className='font-madium' to='/Courses'> Course</Link>
        
      </div>
    </div>
  )
}

export default Navbar
