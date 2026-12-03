import React, { useEffect, useState } from 'react'

const FetchProducts = () => {
  const [items,setItems]=useState([])
//   console.log("Welcome")
  const [count,setCount]=useState(0)
  useEffect(()=>{
     fetch('https://dummyjson.com/products').then((res)=>{
        return res.json()
     })
     .then((products)=>{
        console.log(products.products)
        setItems(products.products)
     })
     .catch((er)=>{
        return er
     })
    }
    ,[count,setCount])
  return (
    <div>
        <h2>Counter:{count}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <h1>Products Page</h1>
        <div style={{
            display:"flex",
            gap:"30px",
            flexWrap:"wrap"
        }}>
            {
            items && items.map((el)=>{
                return <div style={{border:"1px solid black"}}>
                    <img height="100px" width="100px" src={el.images[0]} alt="" />
                    <h3>Title:{el.title}</h3>
                    <p>Price:{el.price}</p>
                </div>
            })
        }
        </div>
    </div>
  )
}

export default FetchProducts