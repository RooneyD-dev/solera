import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Resort from './pages/Resort'
import Accommodation from './pages/Accommodation'
import Dining from './pages/Dining'
import Wellness from './pages/Wellness'
import Destination from './pages/Destination'
import Gallery from './pages/Gallery'
import Journal from './pages/Journal'
import Reservations from './pages/Reservations'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resort" element={<Resort />} />
        <Route path="/accommodation" element={<Accommodation />} />
        <Route path="/accommodation/:slug" element={<AccommodationDetail />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/wellness" element={<Wellness />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App