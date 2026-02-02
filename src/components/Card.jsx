import React from 'react'

function Card({name,rat,img}) {
  return (
    <div className='card'>
        
      <img src={img} alt={name}/>
      <div>
        <h1>{name}</h1>
        <h2>{rat}/10</h2>
      </div>
    </div>
  )
}

export default Card
