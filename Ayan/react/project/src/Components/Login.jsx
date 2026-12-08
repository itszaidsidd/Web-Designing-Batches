import React from 'react'

const Login = () => {
  return (
    <div className='login'>
      <div className="loginbox">
        <h1>Login</h1>
        <h2>Enter Username </h2>
        <input type="text" placeholder='Enter username' className='user'/> <br/>
        <h2>Enter Password</h2>
        <input type="text" placeholder='Enter Password' className='pass' /> <br/>
        <button> Login </button>  
      </div>
    </div>
  )
}
export default Login
