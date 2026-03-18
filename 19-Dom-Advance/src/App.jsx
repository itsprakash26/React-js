import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './pages/Home';
import Welcome from './Pages/Welcome';
import Contact from './Pages/Contact';
import About from './Pages/About';
import Product from './Pages/Product';
import Notfound from './Pages/Notfound';
import Men from './Pages/Men';
import Women from './Pages/Women';
import Kids from './Pages/Kids';
import Courses from './Pages/Courses';
import CourseDetails from './Pages/CourseDetails';
import Navbar2 from './Components/Navbar2';


const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Navbar2 />

      <Routes>
        <Route path='*' element={<Notfound />} />
        <Route path='/' element={<Welcome />} />
        <Route path='/home' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/About' element={<About />} />

  <Route path='/Product' element={<Product />}>

        <Route path='Men' element={<Men />} />
        <Route path='Women' element={<Women />} />
        <Route path='kids' element={<Kids />} />        
  </Route>
        <Route path='/Courses' element={ <Courses />}/>
        <Route path='/Courses/:id' element={<CourseDetails />} />


      </Routes>

      <Footer />
    </div>
  )
}

export default App
