
import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import aimage1 from '../assets/images/a3.avif';
import aimage2 from '../assets/images/a2.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Aboutt() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  return (
        <>
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg px-3 justify-content-start" style={{ backgroundColor: 'navy' }} data-aos="slide-right">
            <div className="container-fluid">
              <Link className="navbar-brand text-white" to="/">BABEL</Link>
              <Link to="/">
                                      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'100px',height:'100px', borderRadius:'10px'}}/>
                                      </Link>
              <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
    
              <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                <ul className="navbar-nav">
                  <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                  <li className="nav-item mx-2"><Link to="/book" className="nav-link text-white">BOOK HUB</Link></li>
  
                   <li className="nav-item mx-2"><Link to="/aboutt" className="nav-link text-white">ABOUT US</Link></li>
                  <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                   <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
  
                  <li className="nav-item mx-2"><Link to="/offer" className="nav-link text-white">OFFERS</Link></li>
                   <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK BY ORDER</Link></li>
  
                  <li className="nav-item mx-2"><Link to="/signn" className="nav-link text-white">REGISTER / LOGIN</Link></li>
    
                </ul>
                  
              </div>
            
            </div>
             
        </nav>
        <div className="container-fluid mt-5 mb-5">
          <img src={aimage1} className='img-fluid' alt="languageimage"  style={{borderRadius:'12px'}}/>
        </div>

    <div className="container-fluid mb-5 mt-5 "  style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}>
      <div className="row">
        <div className="col-md-6">
                    <img src={aimage2} className='img-fluid mt-5 mb-5' alt="languageimage"  style={{borderRadius:'12px'}}/>

        </div>
        <div className="col-md-6 mt-5 mb-5 text-white">
          <h3>ABOUT US</h3>
          <p className="lead text-center">
          At <strong>Babel Books</strong>, we believe that every language is a gateway to a new world. 
          Our mission is to make language learning enjoyable, accessible, and meaningful for learners of all ages.
        </p>
        <p className="text-center">
          From beginner-friendly guides to advanced linguistic resources, our curated collection helps you master 
          new tongues while exploring the cultures behind them. Whether you’re preparing for travel, education, career 
          opportunities, or personal growth, we provide the right tools to help you succeed.
        </p>
        <p className="text-center">
          With a passion for global communication, we aim to connect people through the power of words — one book, 
          one language, one learner at a time.
        </p>
        </div>
      </div>
    </div>
     <div className="row g-4  mt-5 mb-5 mx-2 text-center">
          <div className="col-md-6">
            <div
              className="p-4 h-100 shadow rounded-4"
              style={{
                background: "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
              }}
            >
              <h3 className="fw-bold">Our Mission</h3>
              <p>
                Our mission is to <strong>make language learning simple, engaging, and effective</strong> by 
                offering high-quality books and resources. We strive to empower learners with the tools they 
                need to communicate confidently and connect with the world.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div
              className="p-4 h-100 shadow rounded-4"
              style={{
                background: "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)",
              }}
            >
              <h3 className="fw-bold">Our Vision</h3>
              <p>
                Our vision is to become a <strong>global hub for language learning</strong>, where people from all 
                backgrounds can discover, explore, and embrace new cultures through the power of words.
              </p>
            </div>
          </div>
        </div>

    <section
      className="py-5 mt-5 mb-5 text-white"
      style={{
        background: "linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)",
      }}
    >
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Our Story</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <p className="lead text-center">
              The journey of <strong>Lingua Books</strong> began with a simple
              dream — to make the beauty of languages accessible to everyone.
            </p>
            <p className="text-center">
              Founded by passionate educators and language enthusiasts, we
              started as a small collection of multilingual books, curated to
              help learners take their first steps into new cultures.
            </p>
            <p className="text-center">
              Over time, we grew into a hub for learners worldwide, offering not
              just books but also inspiration, guidance, and a community that
              celebrates the power of communication.
            </p>
            <p className="fw-bold text-center">
              Today, our story continues as we empower people to open doors,
              build bridges, and connect with the world — one book at a time.
            </p>
          </div>
        </div>
      </div>
    </section>



            <footer>
              <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
                <div className="footer-links">
                  <h3>BABEL</h3>
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/book">Shop</Link></li>
                    <li><Link to="/aboutt">About us</Link></li>
                    <li><Link to="/contact">Get In Touch</Link></li>
                   <li><Link to="/offer">Offers</Link></li>
    
                  </ul>
                </div>
                   
      
                <div className="footer-links">
                  <h3>SUPPORT</h3>
                  <ul>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Career</a></li>
                    <li><a href="#">Vision</a></li>
                    <li><a href="#">Our Expert Panel</a></li>
      
                  </ul>
                </div>
      
                <div className="footer-links">
                  <h3>DEVELOPERS</h3>
                  <ul>
                    <li><a href="#">Support</a></li>
                    <li><a href="#">Press</a></li>
                    <li><a href="#">Legal</a></li>
                    <li><a href="#">FAQs</a></li>
                                    <li><a href="#">Terms And Conditions</a></li>
    
                  </ul>
                </div>
      
                <div className="footer-links">
                  <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                  <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
                  <form className="d-flex flex-column flex-sm-row gap-2">
                    <input type="email" className="form-control" placeholder="Enter your email" required />
                    <button className="btn btn-danger">Subscribe</button>
                  </form>
                </div>
              </div>
             <div className="footer-bottom"data-aos="flip-right">
                           <div className="icons"data-aos="flip-right">
                            <i className="bi bi-facebook"></i>
                            <i className="bi bi-linkedin"></i>
                            <i className="bi bi-pinterest"></i>
                            <i className="bi bi-whatsapp"></i>
                            <i className="bi bi-instagram"></i>
                          </div>
                             <p>BABEL &copy; 2025 All rights reserved.</p>
                             </div>
            </footer>
          </>
        );
      }
      export default Aboutt;