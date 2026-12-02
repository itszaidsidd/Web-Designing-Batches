import React, { useState } from 'react'

const Home = () => {
    const [text, setText] = useState("");

    const handleUpperCase = () => {
        setText(text.toUpperCase())
    }

    return (
        <div className='container'>
            <textarea placeholder='Enter text here' onChange={() => setText(event.target.value)} value={text}></textarea>
            <div className="btns">
                <button onClick={handleUpperCase}>Upper Case</button>
                <button onClick={()=>setText(text.toLowerCase())}>Lower Case</button>
                <button onClick={()=>setText("")}>Clear</button>
            </div>
        </div>
    )
}

export default Home
