import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div style={{
        display:"flex",
        width:"100%",
        justifyContent:"space-between"
    }}>
        <h2>Navbar</h2>
        <div style={{
            display:"flex",
            gap:"10px"
        }}>
            <Link to="/"><h3>HomePage</h3></Link>
            <Link to="/about"><h3>AboutPage</h3></Link>
            <Link to="/products"><h3>ProductsPage</h3></Link>
        </div>
    </div>
  )
}

export default Navbar