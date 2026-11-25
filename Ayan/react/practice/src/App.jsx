import './App.css'
import About from './components/About'
import Conact from './components/Conact'
import Home from './components/Home'
import Login from './components/Login'
import Navbar from './components/Navbar'
import {BrowserRouter, Routes,Route} from "react-router-dom"

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Conact/>}/>
      <Route path="/login" element={<Login/>}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
