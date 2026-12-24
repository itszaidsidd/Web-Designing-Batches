import React from 'react';

const Signup = () => {
  return (
    <div className="container">
      <div className="box">
        <form>
          <h1>Sign Up</h1>
          
          <div className="input-group">
            <label htmlFor="name">Enter Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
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
