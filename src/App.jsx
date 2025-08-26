

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import Aboutt from './components/Aboutt';
import Contact from './components/Contact';
import Book from './components/Book';
import Home from './components/Home';
import Logo from './components/Logo';
import Signn from './components/Signn';
import Blog from './components/Blog';
import Offer from './components/Offer';
import Track from './components/Track';



function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'black'}}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Track" element={<Track />} />
        <Route path="/Book" element={<Book />} />
        <Route path="/Offer" element={<Offer />} />
       

        <Route path="/Signn" element={<Signn/>} />
        <Route path="/Logo" element={<Logo />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Aboutt" element={<Aboutt />} />
      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
