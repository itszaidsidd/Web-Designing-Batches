import React from 'react'

const Home = () => {
  return (
    <div>
      <div className="home_main">
        <nav>
          <div className="logo">

          </div>

          <ul>
          <Link to="add.jsx">Add </Link>
          <Link to="remov.jsx">Remove</Link>

          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Home
