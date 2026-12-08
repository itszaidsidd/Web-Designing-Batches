import React from 'react'

const Signup = () => {
  return (
    <div>
      <main className='signupbox'>
        <div className="signup">
           <h1>signup</h1>
        <h2>Enter Name </h2>
        <input type="text" placeholder='Enter Full Name' className='user'/> <br/>
        <h2>Enter Email id </h2>
        <input type="email" placeholder='enter email here ' /> 
        <h2>set Password</h2>
        <input type="text" placeholder=' Password' className='pass' /> <br/>
        <button> signup </button>
        
        </div>
      </main>
    </div>
  )
}

export default Signup
