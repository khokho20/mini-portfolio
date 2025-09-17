//import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header  from './components/Header'
import About  from './components/About'
import Footer  from './components/Footer'
import Mail  from './components/Mail'
import Projects  from './components/Projects'
const App = () => {
  
     
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/mail" element={<Mail />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>
    </Router>
  );
}

export default App;

     



   