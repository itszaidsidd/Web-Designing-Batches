import { useState } from 'react'
import './App.css'
import Navbar from './data/Navbar'
import Home from './data/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Home/>
    </>
  )
}

export default App
