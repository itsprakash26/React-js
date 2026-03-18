import React from 'react'
import { Link, Outlet } from 'react-router'

const Product = () => {
  return (
    <div>

    <div className='flex justify-center gap-10 py-10'>
    <Link className='text-xl font-semibold p-1' to='/Product/Men' >Men</Link>
    <Link className='text-xl font-semibold p-1' to='/Product/Women'>Women</Link>
    <Link className='text-xl font-semibold p-1' to='/Product/Kids'>Kids</Link>

      </div>
      <Outlet />

    </div>
  )
}

export default Product
