
import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/b1.jpg';
import image2 from '../assets/images/b2.jpg';
import image3 from '../assets/images/b3.jpg';
import image4 from '../assets/images/b4.jpg';
import image5 from '../assets/images/b5.jpg';
import image6 from '../assets/images/b6.jpg';
import image7 from '../assets/images/b7.jpg';
import image8 from '../assets/images/b8.jpg';
import image9 from '../assets/images/b9.jpg';
import image10 from '../assets/images/b10.jpg';
import image11 from '../assets/images/b13.jpg';
import image12 from '../assets/images/b12.jpg';

function Book() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const bookss = [
    {
      title: "French Dummies",
      price: "$15",
      desc: "Learn French with practical exercises and real-life dialogues.",
      image: image1,
    },
    {
      title: "French Grammar",
      price: "$18",
      desc: "Start your French journey with simple grammar and vocabulary.",
      image: image2,
    },
    {
      title: "Italain Made Easy",
      price: "$20",
      desc: "A step-by-step guide to learning Italy with ease.",
      image: image3,
    },
    {
      title: "Thai",
      price: "$22",
      desc: "Master Thai for beginners.",
      image: image4,
    },
    {
      title: "Beginners Korean",
      price: "$18",
      desc: "Start your Korean journey with simple grammar and vocabulary.",
      image: image5,
    },{
      title: "Beginners Greek",
      price: "$22",
      desc: "Start your Greek journey with simple grammar and vocabulary.",
      image: image6,
    },{
      title: "Beginners Portugeese",
      price: "$20",
      desc: "Master and basic Portugeese for beginners.",
      image: image7,
    },{
      title:  "Spanish Dummies",
      price: "$18",
      desc:  "Start your Spanish journey with simple grammar and vocabulary.",
      image: image8,
    },{
      title: "Beginners Vietnamese",
      price: "$22",
      desc: "Start your vietamnese journey with simple grammar and vocabulary.",
      image: image9,
    },{
      title:"Beginners Arabic",
      price: "$15",
      desc: "Start your Arabic journey with simple grammar and vocabulary.",
      image: image10,
    },{
      title: "Beginners Latin",
      price: "$20",
      desc: "Start your Latin journey with simple grammar and vocabulary.",
      image: image11,
    },{
      title: "Beginners Chinese",
      price: "$12",
      desc: "Start your Chinese journey with simple grammar and vocabulary.",
      image: image12,
    },
  ];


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
  

    <section className="py-5" id="shop" 
      style={{ background: "linear-gradient(135deg, #f7971e, #ffd200)" }}>
      <div className="container">
        <h2 className="text-center fw-bold text-dark mb-5">Shop at Book Hub 📚</h2>
        <div className="row g-4">
          {bookss.map((bookss, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-lg border-0">
                <img src={bookss.image} className="img-fluid" alt={bookss.title} />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{bookss.title}</h5>
                  <p className="text-muted">{bookss.desc}</p>
                  <h6 className="fw-bold text-primary">{bookss.price}</h6>
                  <button className="btn btn-dark mt-2 w-100">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="py-5 text-white text-center" 
  style={{ background: "linear-gradient(135deg, #11998e, #38ef7d)" }}>
  <div className="container">
    <h2 className="fw-bold mb-3">Need Book Recommendations?</h2>
    <p className="mb-4 fs-5">Chat with us directly for personalized language learning book suggestions.</p>
    <a href="https://wa.me/9442482810" className="btn btn-light btn-lg fw-bold">
      <i className="bi bi-whatsapp me-2"></i> Chat on WhatsApp
    </a>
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
};

export default Book;
