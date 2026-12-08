import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className="nav">
        <ul>
            <li><Link to="/Login">Login</Link></li>
            <li><Link to="/Signup">Signup</Link></li>
        </ul>
      </div>
  )
}

export default Navbar
