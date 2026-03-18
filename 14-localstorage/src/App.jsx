import React from 'react'

const App = () => {


// const user ={
//   username:'jhon',
//   age:20,
//   city:'delhi'
// }

// localStorage.setItem('user',JSON.stringify( user))   

const user = JSON.parse( localStorage.getItem('user'))
  console.log(user);



  return (
    <div>
      APP
    </div>
  )
}

export default App
