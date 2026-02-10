import React, { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import ProductItem from './components/ProductItem'



function App() {
      const [productData, setProductData] = useState([])
  
      useEffect(()=>{
          hdlFetch()
      },[])
  
      const hdlFetch = () => {
          fetch('https://fakestoreapi.com/products')
          .then((res)=> res.json())
          .then((data)=> {setProductData(data)})
      }
      console.log(productData)
  return (
     <div>
        <h1 className='text-5xl'>Products Fetch & Filter</h1>
        <hr className='mt-4'/>
        <ProductList products={productData} hdlFetch={hdlFetch}/>
        {/* <pre>{JSON.stringify(productData, null, 2)}</pre> */}
    </div>
  )
}

export default App