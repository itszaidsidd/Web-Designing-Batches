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
        {
          
          !user?
          <>
          <Link to="/">Home</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
        <Link to="/about"> About </Link>
          </>
          :
          <>
          <Link to="/add-product">Add Product</Link>
          <Link to="/list-product">List Product</Link>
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
