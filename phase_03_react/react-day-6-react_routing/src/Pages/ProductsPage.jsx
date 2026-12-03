import React, { useEffect, useState } from 'react'
import axios from 'axios'
const ProductsPage = () => {
 // npm i axios
 const [todos,setTodos]=useState([])
 const [loading,setLoading]=useState(false)
 const [error,setError]=useState(false)
  useEffect(()=>{
    try {
        setLoading(true)
        axios.get('https://jsonplaceholder.typicode.com/todos').then((res)=>{
        console.log(res.data)
        setTodos(res.data)
        setLoading(false)
     })   
    } catch (er) {
       console.log(er)
       setError(true) 
    }
  },[])
  if(loading){
    return <h1>Data is getting Fetched....</h1>
  }
  if(error){
    return <h1>Requested Api Failed to fetch</h1>
  }
  return (
    <div>
        <h1>Todo Page</h1>
        <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(4,1Fr)"
        }}>
            {
                todos && todos.map((el)=>{
                    return <div key={el.id} style={{border:"1px solid black"}}>
                        <p>{el.id}</p>
                        <h4>{el.title}</h4>
                    </div>
                })
            }
        </div>
    </div>
  )
}

export default ProductsPage