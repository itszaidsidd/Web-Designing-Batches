import React from 'react';
import { useState } from 'react';

const Signup = () => {
  const [admin, setadmin] = useState(0)
  return (
    <div className="container">
      <div className="box">
        <form>
          <h1>Sign Up</h1>
          <div className="input-group">
            <label htmlFor="name">Enter Name</label>
            <input type="text" id="name" value={admin} placeholder="John Doe" required onChange={()=>{setadmin(event.target.value)}} />
          </div>
          <div className="input-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" placeholder="example@mail.com" required />
          </div>

          <div className="input-group">
            <label htmlFor="password">Create Password</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className="submit-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
