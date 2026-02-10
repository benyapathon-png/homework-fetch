import React from 'react'

function ProductItem ({filterProducts}) {

  return (
    <div>
        <div className='flex flex-wrap gap-5 justify-around'>
          {filterProducts.map(el => (
            <div key={el.id}  className='bg-lime-200 w-120 h-180 mt-8 border-2 rounded-2xl px-4'>
                <img className='w-50 h-60 mx-auto pt-2.5' src={el.image}/> 
                <p className='mt-8 text-center border-2 w-fit px-2 flex mx-auto'>{el.title}</p>
                <p className='mt-8 text-center'>Description : {el.description}</p>
                <p className='mt-8 text-center'>Price : {el.price}</p>
            </div>
        ))}
        </div>
    </div>
  )
}

export default ProductItem