import React, { useState, useEffect } from 'react'
import ProductItem from '../components/ProductItem'

function ProductList({products}) {
    const [filterProducts,setfilterProducts] = useState([])
    console.log(products)
    const btnCate = [...new Set(products.map(el=> el.category))]
    // console.log(btnCate)
    useEffect(()=>{
        if (products) {
            setfilterProducts(products)
        }
          },[products])
      
    const hdlAllClick = () => {
        setfilterProducts(products)
        // console.log(filterProducts)
    }

    const hdlFilter = evt => {
        const filterResult = products.filter((el)=>el.category==evt.target.textContent)
        setfilterProducts(filterResult)
        // console.log("filter",filterProducts)
        // console.log(evt.target.textContent)
    }

  return (
    <div className='bg-amber-200 h-2000'>
        <div className='flex gap-4 pl-4'>
        {btnCate.map(el => (<button onClick={hdlFilter} className='mt-8 px-2 py-1 border-2 rounded-xl bg-pink-300'
        key={el}>{el}</button>))}
       <button onClick={hdlAllClick}className='px-2 py-1 border-2 rounded-xl  bg-pink-300 mt-8' >All</button>
        </div>
        <p className='bg-pink-200 border-2 px-2 py-1 mt-2.5 w-35 pl-5 ml-4 rounded-xl'>Amount : {filterProducts.length}</p>
    <div>
    </div>
        <ProductItem filterProducts={filterProducts}/>
    </div>
  )
}

export default ProductList