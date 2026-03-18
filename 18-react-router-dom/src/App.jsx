import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Nav from './Components/Nav';
import Welcome from './pages/Welcome';
import Product from './pages/Product';



const App = () => {
  return (

    <div >
    <Nav />

      <Routes>
      <Route path='/' element={<Welcome/>} />
       <Route path='/Home' element={ <Home /> } /> 
       <Route path='/Contact' element= { <Contact /> } />
       <Route path='/About' element= { <About /> } />
       <Route path='/Product' element= { <Product />} />
       

      </Routes>

    </div>
  )
}

export default App
