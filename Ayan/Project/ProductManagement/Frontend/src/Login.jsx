import React from 'react'
import { useState } from 'react'

const Login = () => {
   const [admin, setadmin] = useState(0)
  return (
    <div>
      <div className="loginbox">
        <h1>Login</h1>
        Enter username
        <input type="email"/>
        Enter password
        <input type="password"/>
        <button>Login</button>
      </div>
    </div>
  )
}

export default Login
