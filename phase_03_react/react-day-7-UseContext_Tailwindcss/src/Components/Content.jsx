import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

const Content = () => {
 const {theme} =useContext(ThemeContext)
  return (
    <div className={`min-h-screen border-2 
         ${theme=="light"?"bg-teal-50" :"bg-black text-white"}
    `}>
        <p className='text-lg'>Current Theme : {theme}</p>
        <p className='mt-2 text-sm opacity-70'>This component got the theme without passing props..</p>
    </div>
  )
}

export default Content