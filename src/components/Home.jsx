
import React, { useEffect , useState} from 'react';
import { FaBookOpen, FaGlobe, FaUsers } from "react-icons/fa";

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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
   

    <div>
      {/* 🌟 Hero Section */}
      <section
        className="text-white text-center d-flex align-items-center"
        style={{
          height: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">Language Learning Bookshop</h1>
          <p className="lead mb-4">
            Discover books, guides, and resources to master new languages &
            explore cultures.
          </p>
          <Link to="/offer"
            className="btn btn-lg text-white fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
              border: "none",
            }}
          >
            View Offers
          </Link>
        </div>
      </section>

      {/* 🌍 Highlights */}
      <section className="py-5 text-center text-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <FaBookOpen size={40} className="text-primary mb-3" />
              <h5 className="fw-bold text-light">Wide Book Collection</h5>
              <p className='text-light'>From beginner to advanced, explore books in multiple languages.</p>
            </div>
            <div className="col-md-4">
              <FaGlobe size={40} className="text-success mb-3" />
              <h5 className="fw-bold text-light">Global Languages</h5>
              <p className='text-light'>Learn Spanish, French, Japanese, German, Chinese, and more.</p>
            </div>
            <div className="col-md-4">
              <FaUsers size={40} className="text-danger mb-3" />
              <h5 className="fw-bold text-light">Community Events</h5>
              <p className='text-light'>Join book clubs, author meets, and language learning events.</p>
            </div>
          </div>
        </div>
      </section>

     </div>
     {/* 📊 Stats Section */}
<section className="py-5 text-center bg-light">
  <div className="container">
    <div className="row g-4">
      <div className="col-md-4">
        <h2 className="fw-bold">10,000+</h2>
        <p>Books Sold</p>
      </div>
      <div className="col-md-4">
        <h2 className="fw-bold">5,000+</h2>
        <p>Happy Learners</p>
      </div>
      <div className="col-md-4">
        <h2 className="fw-bold">15+</h2>
        <p>Languages Available</p>
      </div>
    </div>
  </div>
</section>


<section className="py-5 bg-light">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">What Our Readers Say</h2>
    <div className="row g-4">
      {/* Review 1 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "I learned French with just 3 books from this shop – super easy and fun!"
          </p>
          <strong>- Priya Sharma</strong>
        </div>
      </div>

      {/* Review 2 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "Great offers and very helpful staff for language learners. I recommend it!"
          </p>
          <strong>- Arjun Mehta</strong>
        </div>
      </div>

      {/* Review 3 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "Best collection for Spanish learners! Got everything I needed in one place."
          </p>
          <strong>- Sofia Lopez</strong>
        </div>
      </div>

      {/* Review 4 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "Amazing bookshop! The German grammar books were a life saver for my exams."
          </p>
          <strong>- Rahul Verma</strong>
        </div>
      </div>

      {/* Review 5 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "I joined their book club and met so many language enthusiasts. Loved it!"
          </p>
          <strong>- Meena Patel</strong>
        </div>
      </div>

      {/* Review 6 */}
      <div className="col-md-4">
        <div className="p-4 shadow rounded-4 bg-white h-100">
          <p>
            "Affordable prices and excellent quality books. A paradise for learners."
          </p>
          <strong>- Daniel Kim</strong>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="py-5" style={{ background: "linear-gradient(135deg, #e3f2fd, #ffffff)" }}>
  <div className="container">
    <h2 className="fw-bold text-center mb-5">📖 Why Choose Us?</h2>
    <div className="row g-4 text-center">
      
      <div className="col-md-3">
        <div className="card shadow h-100 border-0">
          <div className="card-body">
            <i className="bi bi-book-half display-4 text-primary mb-3"></i>
            <h5 className="fw-bold">Wide Collection</h5>
            <p className="text-muted">Thousands of books from classics to new releases at your fingertips.</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card shadow h-100 border-0">
          <div className="card-body">
            <i className="bi bi-truck display-4 text-success mb-3"></i>
            <h5 className="fw-bold">Fast Delivery</h5>
            <p className="text-muted">Get your favorite books delivered quickly and securely to your doorstep.</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card shadow h-100 border-0">
          <div className="card-body">
            <i className="bi bi-currency-dollar display-4 text-warning mb-3"></i>
            <h5 className="fw-bold">Affordable Prices</h5>
            <p className="text-muted">Best deals and offers to make reading accessible to everyone.</p>
          </div>
        </div>
      </div>
      
      <div className="col-md-3">
        <div className="card shadow h-100 border-0">
          <div className="card-body">
            <i className="bi bi-emoji-smile display-4 text-danger mb-3"></i>
            <h5 className="fw-bold">Customer Satisfaction</h5>
            <p className="text-muted">We value our readers and provide dedicated support for a smooth experience.</p>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</section>

<section className="py-5 text-white" 
  style={{ background: "linear-gradient(135deg, #ff512f, #dd2476)" }}>
  <div className="container text-center">
    <h2 className="fw-bold mb-3">Stay Updated with Book Hub</h2>
    <p className="mb-4 fs-5">Get the latest book releases, offers, and language tips in your inbox.</p>
    <div className="d-flex justify-content-center">
      <input type="email" className="form-control w-50 me-2" placeholder="Enter your email" />
      <button className="btn btn-dark fw-bold">Subscribe</button>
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
      export default Home;