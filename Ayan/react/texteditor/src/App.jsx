import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <h1>Text Additor App</h1>
        <div className="buttons">
          <button className='btn'> Uppercase </button>
          <button className='btn'> Lowercase </button>
          <button className='btn'> capitalize </button>
          <button className='btn'> Bold </button>
          <button className='btn'> Italic </button>
          <button className='btn'> Dark </button>
        </div>
        <textarea placeholder='Type somethig here...'> </textarea>
      </main>
    </>
  )
}

export default App
