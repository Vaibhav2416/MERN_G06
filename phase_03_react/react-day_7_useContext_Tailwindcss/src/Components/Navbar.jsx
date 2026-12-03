import React, { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

const Navbar = () => {
  const {theme,toggleTheme} =useContext(ThemeContext)
  console.log(theme)

  return (
    <div className={`flex justify-between px-3 py-3 border-2 
     ${theme=="light"?"bg-teal-50" :"bg-black text-white"}
    `}>
        <h2 className='text-3xl italic'>My Application</h2>
        <button onClick={toggleTheme} className='border-2 
        p-2 rounded-2xl
        cursor-pointer hover:bg-blue-200'>Switch to Theme</button>
    </div>
  )
}

export default Navbar