import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Course from './pages/Course'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"        element={<Home />}    />
          <Route path="/about"   element={<About />}   />
          <Route path="/course"  element={<Course />}  />
          <Route path="/blog"    element={<Blog />}    />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
