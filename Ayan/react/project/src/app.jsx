import { useState } from 'preact/hooks'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './app.css'
import Navbar from './Components/Navbar'
import Login from './Components/Login'
import Signup from './Components/Signup'
export function App() {
  return (
   <>
   <main>
      <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
    </Routes>
   </BrowserRouter>
   </main>
   </>
  )
}
