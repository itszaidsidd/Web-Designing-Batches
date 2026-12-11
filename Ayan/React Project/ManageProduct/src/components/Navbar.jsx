import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({name}) => {
  const navigate=useNavigate()
  const isLogin=localStorage.getItem('username')


  const handleLogout=()=>{
    localStorage.clear('username')
    navigate('/login')
  }
  return (
    <nav>
      <div className="logo">
        {/* <h1>Product Management</h1> */}
        <h1>{name}</h1>
      </div>
      <div>
        <Link to="/">About</Link>
        {
          !isLogin? 
          <>
          <Link to="/signup">Signup</Link> 
          <Link to="/login">Login</Link>
          </>
          :<Link to='/login' onClick={handleLogout}>Logout</Link>

        }
      </div>
    </nav> 
  )
}

export default Navbar
