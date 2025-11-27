import React from 'react'
import Homepage from './pages/Homepage'
import Layout from './components/Layout'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About.jsx'
const App = () => {
  return (
    <div>
       <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/about"  element={<About />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
