import { use, useState } from 'react'
import './App.css'

function App() {
  const [text,setText]=useState("")
  const [aqsa,changeCase]=useState("capitalize")
  const [lubna,changeAlign]=useState('left')
  const [bold,setBold]=useState("")
  const [italic,setItalic]=useState("")

  const handleUpperCase=()=>{
    // setText(text.toUpperCase())
    changeCase('uppercase')
  }

  const handleLowerCase=()=>{
    // setText(text.toLowerCase())
    changeCase('lowercase')
  }
  
  const hanldeCapitalize=()=>{
    // setText(text.to)
    changeCase('capitalize')
  }

  const handleBold=()=>{
    if(bold){
      setBold("")
    }else{
      setBold('bold')
    }
  }

  const hanldeItalic=()=>{
    if(italic){
      setItalic("")
    }else{
      setItalic('italic')
    }
  }

  return (
    <>
      <main>
        <h1>TEXT EDITOR</h1>
        <div className="btns">
          <button onClick={handleBold}>Bold</button>
          <button onClick={hanldeItalic}>Italic</button>
          <button onClick={()=>changeAlign('left')}>Left</button>
          <button onClick={()=>changeAlign('center')}>Center</button>
          <button onClick={()=>changeAlign('right')}>Right</button>
          <button onClick={handleUpperCase}>Upper Case</button>
          <button onClick={handleLowerCase}>Lower Case</button>
          <button onClick={hanldeCapitalize}>Capitalize</button>
          <button onClick={()=>setText("")}>Clear Text</button>
        </div>
        <textarea className={`${aqsa} ${lubna} ${bold} ${italic}`} placeholder='Enter text here..' value={text} onChange={()=>setText(event.target.value)}></textarea>
      </main>
    </>
  )
}

export default App
