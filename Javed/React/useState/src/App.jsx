import { useState } from 'react'
import './App.css'

function App() {
  // let a=10
  const [count,setCount]=useState(0)
  const [text,setText]=useState('kuch bhi')
  const [text2,setText2]=useState("")

  const handleChange=()=>{
    setText(event.target.value)
  }

  // const counter=()=>{
  //   // a=a+1
  //   // console.log(a)
  //   setCount(count+1)
  // }
  return (
    <>
      <div className="counter">
        <div className="value">{count}</div>
        {/* <button onClick={()=>setCount(count+1)}>Click me {count}</button> */}
        <div className="btns" style={{display:"flex",gap:"20px"}}>
          
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <button disabled={count==0} onClick={()=>{
          if(count>0){
            setCount(count-1)
          }
          }}>Decrement</button>
        </div>
        <input type="text" value={text} onChange={handleChange} />
        <input type="text" value={text2} onChange={()=>setText2(event.target.value)} />
      </div>
    </>
  )
}

export default App
