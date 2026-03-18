import React from 'react'

const Navbar = (props) => {
    const ChangeThem = ()=>{
        props.setThem('Dark')

    }
     const ChangeThem2 = ()=>{
        props.setThem('light')

    }
  
  return (
    <div>
      <button onDoubleClick={ChangeThem2} onClick={ChangeThem} className='btn'>Change Them</button>
    </div>
  )
}

export default Navbar
