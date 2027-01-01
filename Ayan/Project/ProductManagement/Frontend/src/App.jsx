import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Nav from './Nav'
import Signup from './Signup'
import Login from './Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home'
import About from './About'
import Add from './Add'
import ListProduct from './ListProduct'
function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <BrowserRouter>
  <Nav/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About/>} />
        <Route path="/list-product" element={<ListProduct/>}/>
        <Route path="/add-product" element={<Add/>}/>
      </Routes>
    </BrowserRouter>
  
   </>
  )
}

export default App
