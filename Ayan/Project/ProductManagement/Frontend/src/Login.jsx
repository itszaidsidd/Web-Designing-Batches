import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate=useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handleSubmit = async (event) => {
    event.preventDefault()
    let result=await fetch('http://localhost:3000/login',{
      method:'POST',
      body:JSON.stringify({email,password}),
      headers:{
        'Content-Type': 'application/json'
      }
    })
    result=await result.json();
    if(!result.error){
      localStorage.setItem('user',JSON.stringify(result))
      alert('login')
      console.log(result)
      navigate('/list-product')
    }else{
      alert(result.error)
    }
}

  return (
    <div className="container">
      <div className="box">
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>
          <div className="input-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" value={email} placeholder="example@mail.com" required onChange={() => { setEmail(event.target.value) }} />
          </div>

          <div className="input-group">
            <label htmlFor="password">Enter Password</label>
            <input type="password" id="password" value={password} placeholder="••••••••" required onChange={() => { setPassword(event.target.value) }} />
          </div>

          <button type="submit" className="submit-btn">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
