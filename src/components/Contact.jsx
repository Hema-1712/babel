
import React, { useEffect , useState} from 'react';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Contact() {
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


    <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
      }}
    >
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Contact Us</h2>
        <p className="text-center fw-bold text-white mb-5">
          Have questions, need book recommendations, or want to collaborate? 
          We’d love to hear from you!
        </p>

        {/* Contact Form */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <form className="p-4 rounded shadow bg-white text-dark">
              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn text-white fw-bold w-100"
                style={{
                  background: "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
                  border: "none",
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-center text-white fw-bold mt-5">
          <p>
            <FaMapMarkerAlt className="me-2" />
            123 Knowledge Street, Booktown, World
          </p>
          <p>
            <FaPhoneAlt className="me-2" />
            +91 9442482810
          </p>
          <p>📧 support@babel.com</p>

          {/* WhatsApp + Call Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <a
              href="https://wa.me/919442482810"
              target="_blank"
              rel="noopener noreferrer"
              className="btn d-flex align-items-center text-white fw-bold"
              style={{
                background: "linear-gradient(90deg, #25d366 0%, #128c7e 100%)",
                border: "none",
              }}
            >
              <FaWhatsapp className="me-2" /> WhatsApp
            </a>

            <a
              href="tel:+919442482810"
              className="btn d-flex align-items-center text-white fw-bold"
              style={{
                background: "linear-gradient(90deg, #36d1dc 0%, #5b86e5 100%)",
                border: "none",
              }}
            >
              <FaPhoneAlt className="me-2" /> Call Now
            </a>
          </div>
        </div>

        {/* Google Map Embed */}
        <div className="mt-5">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086126956853!2d-122.42177838468124!3d37.77492977975944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808d4f0d7d13%3A0x8eec4cf0a2b0dbd3!2sBookstore!5e0!3m2!1sen!2sin!4v1692888888888"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  

    {/* Footer */}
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
      export default Contact;