import React from 'react'

const Card = ({title,desc}) => {
  return (
    <div className='card'>
      <h1>{title}</h1>
      <h2>This is card component {desc}</h2>
    </div>
  )
}

export default Card

// npx create-react-app myApp
// npm start


