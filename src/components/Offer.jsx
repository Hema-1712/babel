
import React, { useEffect , useState} from 'react';
import { FaBookOpen, FaTag, FaGift } from "react-icons/fa";

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Offer() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const offers = [
    {
      icon: <FaBookOpen size={40} />,
      title: "Buy 2 Get 1 Free",
      description: "Grab any two beginner books and get the third one free!",
      gradient: "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
    },
    {
      icon: <FaTag size={40} />,
      title: "Student Discount",
      description: "Flat 20% off for students – show your ID and save big.",
      gradient: "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)",
    },
    {
      icon: <FaGift size={40} />,
      title: "Cultural Pack",
      description:
        "Learn 3 languages but pay only for 2 – perfect for explorers!",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
  ];
   // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    // Set offer end date (3 days from now)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          mins: Math.floor((distance / (1000 * 60)) % 60),
          secs: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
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
        <h2 className="fw-bold text-center mb-5">Special Offers</h2>

        {/* Countdown Timer */}
        <div className="text-center mb-5">
          <h4 className="fw-bold">⏳ Limited Time Offer Ends In:</h4>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <div className="p-3 bg-dark rounded text-white">
              <h5>{timeLeft.days}</h5>
              <small>Days</small>
            </div>
            <div className="p-3 bg-dark rounded text-white">
              <h5>{timeLeft.hours}</h5>
              <small>Hours</small>
            </div>
            <div className="p-3 bg-dark rounded text-white">
              <h5>{timeLeft.mins}</h5>
              <small>Mins</small>
            </div>
            <div className="p-3 bg-dark rounded text-white">
              <h5>{timeLeft.secs}</h5>
              <small>Secs</small>
            </div>
          </div>
        </div>

        {/* Offers */}
        <div className="row g-4">
          {offers.map((offer, i) => (
            <div className="col-md-4" key={i}>
              <div
                className="card h-100 text-white shadow rounded-4 text-center p-4"
                style={{
                  background: offer.gradient,
                }}
              >
                <div className="mb-3">{offer.icon}</div>
                <h5 className="fw-bold">{offer.title}</h5>
                <p>{offer.description}</p>
                <a
                  href="#"
                  className="btn text-white fw-bold mt-3"
                  style={{
                    background:
                      "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
                    border: "none",
                  }}
                >
                  Grab Offer
                </a>
              </div>
            </div>
          ))}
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
      export default Offer;