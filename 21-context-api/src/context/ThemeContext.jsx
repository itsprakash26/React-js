import React, { createContext, useState } from 'react'

export const ThemeDataContex = createContext()

 const ThemeContext = (props) => {
    
    const [them, setThem] = useState('light')
  return (
    <div>
     <ThemeDataContex.Provider value={[them,setThem]}>
         {props.children}
     </ThemeDataContex.Provider>
    </div>
  )
}

export default ThemeContext
