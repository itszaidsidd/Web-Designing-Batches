import './App.css'
import About from './components/About'
import { useState } from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

function App() {
   const [user,setUser]=useState([])

  return (
    <>
      <BrowserRouter>
        <Navbar name='Product Management'/>
        <Routes>
          <Route path="/" element={<About name="Zaid"  />}/>
          <Route path="/signup" element={<Signup user={user} setUser={setUser}/>}/>
          <Route path="/login" element={<Login user={user}/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
