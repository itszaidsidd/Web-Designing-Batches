
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import About from './About'
import Contact from './Contact'
import Login from './Login'
import Navbar from './Navbar'

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    </BrowserRouter>
    </>
  )
}

export default App
