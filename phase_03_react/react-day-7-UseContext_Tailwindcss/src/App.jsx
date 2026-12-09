import React from 'react'
import Navbar from './Components/Navbar'
import Content from './Components/Content'
import { ThemeProvider } from './Components/ThemeContext'

const App = () => {
  return (
    <div>
      <ThemeProvider>
      <Navbar />
      <Content />
      </ThemeProvider>
    </div>
  )
}

export default App