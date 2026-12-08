import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate=useNavigate()
    const [user,setUser]=useState("")
    const [pass,setPass]=useState("")

    const handleSubmit=()=>{
        // alert(`username : ${user}, passowrd : ${pass}`)
        if(user=="ayan@test.com" && pass=="abc@123"){
            alert('Succesfully Login')
            navigate('/dashboard')
        }else{
            alert("Invalid username or password")
        }
    }

  return (
    <div className='login'>
        <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Enter username</label>
        <input type="text" value={user} onChange={()=>setUser(event.target.value)} />
        <label htmlFor="password">Enter Password</label>
        <input type="text" value={pass} onChange={()=>setPass(event.target.value)} />
        <button>SUBMIT</button>
      </form>
    </div>
  )
}

export default Login
