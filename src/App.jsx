import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Contacts from './pages/Contacts.jsx'
import O_nas from './pages/O_nas.jsx'
import Home from './pages/Home.jsx'
import Head from './components/Head.jsx'
import './App.css'

function App() {


  return (
    <>
  <BrowserRouter>
    <Head/>
    <Routes>
      <Route path='/' element = {<Home/>} />
      <Route path='/O_nas' element = {<O_nas/>} />
      <Route path='/contacts' element = {<Contacts/>} />
    </Routes>
  
  </BrowserRouter>
    </>
  )
}

export default App
