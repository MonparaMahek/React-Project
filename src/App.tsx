import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Project from './pages/Project'
import Protected from './components/Protected'
import './styles/app.css'
import { useState } from 'react'

const App = () => {
  return (
    <div className='container'>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/' element={<Protected />}>
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='about' element={<About />} />
          <Route path='project' element={<Project />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App