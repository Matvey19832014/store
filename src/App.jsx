import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Contacts from './pages/Contacts.jsx'
import O_nas from './pages/O_nas.jsx'
import Home from './pages/Home.jsx'
import Head from './components/Head.jsx'
import Footer from './components/Footer1.jsx'
import './App.css'
import Bag from './pages/Bag.jsx'
import { useState } from 'react'

function App() {
const [cart,setCart] = useState([])

function AddToCart(product) {
  setCart(items => [...items, product])
}
function removeFromCart(index) {
  setCart(items => items.filter((_, i) => i !== index))
}

  return (
    <>
  <BrowserRouter>
    <Head count={cart.length}/>
    <Routes>
      <Route path='/' element = {<Home AddToCart={AddToCart}/>} />
      <Route path='/O_nas' element = {<O_nas/>} />
      <Route path='/contacts' element = {<Contacts/>} />
      <Route path='/Bag' element = {<Bag cart={cart} removeFromCart={removeFromCart}/>}/>
    </Routes>
    <Footer/>
  </BrowserRouter>
    </>
  )
}

export default App
