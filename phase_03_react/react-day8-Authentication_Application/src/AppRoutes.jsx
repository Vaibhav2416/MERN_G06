import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import { AuthContext } from './AuthContext'

const AppRoutes = () => {
  const {user} =useContext(AuthContext)

  return (
        <Routes>
            {/* Registration Page */}
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />}/>

            {/* Login Page */}
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />}/>
            {/* Dashboard Page */}
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />}/>

            {/* Default Page */}
            <Route path="/" element={<Navigate to="/login" />}/>
            {/* Invalid URL */}
            <Route path="*" element={<Navigate to="/login" />}/>
        </Routes>
  )
}

export default AppRoutes