import React, { useState } from 'react'


const Login = () => {
  const [user, setuser]=useState();
   const [pass, setpass]=useState();

   alert(user)



  return (
    <form>

    <div className='login'>
      <div className="loginbox">
        <h1>Login</h1>
        <h2>Enter Username </h2>
        <input type="text" value={user} placeholder='Enter username' className='user'/> <br/>
        <h2>Enter Password</h2>
        <input type="text" value={pass} placeholder='Enter Password' className='pass' /> <br/>
        <button> Login </button>  
      </div>
    </div>
    </form>
  )
}
export default Login
