import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <div className="logo">
        <h1>Product Management</h1>
      </div>
      <div>
        <Link to="/">About</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
