import React from 'react'
import "./Style.css"

const Card = ({title}) => {
  return (
    <div className='card'>
      <h1 className="title">{title}</h1>
      <p>It is {title} Lesson. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus praesentium ea corrupti at perspiciatis aliquam voluptates, qui tempora dolorum incidunt facilis mollitia maiores numquam hic neque veniam animi nulla ullam!</p>
    </div>
  )
}

export default Card
