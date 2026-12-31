import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {
  const navigate=useNavigate()
    const user=localStorage.getItem('user')

    const handleLogout=()=>{
      localStorage.clear();
      navigate('/')
    }
  return (
    <div>
        <div className="nav">

      <ul>
        <Link to="/">Home</Link>
        {
          
          !user?
          <>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
        <Link to="/about"> About </Link>
          </>
          :
          <>
        <Link to="/login" onClick={handleLogout}>Logout</Link>
        <h4>{JSON.parse(user).name}</h4>
          </>
        }
      </ul>
        </div>
    </div>
  )
}

export default Nav
