import React from 'react';
import { useState } from 'react';

const Signup = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handleSubmit = async (event) => {
    // event.preventDefault()
    // alert(`name : ${name} - email : ${email} - password : ${password}`)
    console.log(`name : ${name} - email : ${email} - password : ${password}`)
    let result = await fetch('http://localhost:3000/signup', {
      method: 'POST',
      body: JSON.stringify({name, email, password}),
      headers: {
        'Content-Type': 'application/json'
      }
    })
    result = await result.json()
    console.log(result)
    alert('Successfuly Signup')
}

  return (
    <div className="container">
      <div className="box">
        <form onSubmit={handleSubmit}>
          <h1>Sign Up</h1>
          <div className="input-group">
            <label htmlFor="name">Enter Name</label>
            <input type="text" id="name" value={name} placeholder="John Doe" required onChange={() => { setName(event.target.value) }} />
          </div>
          <div className="input-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" value={email} placeholder="example@mail.com" required onChange={() => { setEmail(event.target.value) }} />
          </div>

          <div className="input-group">
            <label htmlFor="password">Create Password</label>
            <input type="password" id="password" value={password} placeholder="••••••••" required onChange={() => { setPassword(event.target.value) }} />
          </div>

          <button type="submit" className="submit-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
