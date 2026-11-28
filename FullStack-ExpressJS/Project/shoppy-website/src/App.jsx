import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Products from './Pages/Products'
import Cart from './Pages/Cart'
import Orders from './Pages/Orders'
import Profile from './Pages/Profile'
import About from './Pages/About'
import Contact from './Pages/Contact'
const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route  path='/' element={<Home/>}/>
          <Route  path='/login' element={<Login/>}/>
          <Route  path='/signup' element={<Signup/>}/>
          <Route  path='/profile' element={<Profile/>}/>
          
          
          <Route  path='/about' element={<About/>}/>
          <Route  path='/contact' element={<Contact/>}/>
          <Route  path='/orders' element={<Orders/>}/>
          <Route  path='/cart' element={<Cart/>}/>
          <Route  path='/product' element={<Products/>}/>


        </Routes>
      </Router>
    
    </>
  )
}



export default App