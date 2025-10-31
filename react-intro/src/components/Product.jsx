import React from 'react'

function Product({name, price, category}) {
  return (
    <div className='product'>
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <p>Category: {category}</p>
    </div>
  )
}

export default Product