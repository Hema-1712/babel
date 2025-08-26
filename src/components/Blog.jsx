
import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const posts = [
    {
      title: "Top 5 Books to Learn Spanish for Beginners",
      excerpt:
        "Discover the best beginner-friendly Spanish books that make learning fun and effective.",
      link: "#",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      title: "How Reading Boosts Language Learning Faster",
      excerpt:
        "Reading is one of the fastest ways to improve vocabulary, grammar, and cultural knowledge.",
      link: "#",
      gradient: "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
    },
    {
      title: "10 Common Mistakes Language Learners Make",
      excerpt:
        "Avoid these pitfalls and learn smarter with our expert language tips and tricks.",
      link: "#",
      gradient: "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)",
    },
  ];
 const postss = [
    {
      title: "10 Easy Hacks to Memorize Vocabulary Faster",
      date: "August 20, 2025",
      excerpt: "Struggling with new words? These simple memory tricks will help you master vocabulary in no time.",
      category: "Language Tips",
    },
    {
      title: "Exploring Japanese Culture Through Manga",
      date: "August 18, 2025",
      excerpt: "Manga isn’t just entertainment — it’s a cultural gateway and a fun way to learn Japanese expressions.",
      category: "Culture & Travel",
    },
    {
      title: "How Reading a Chapter a Day Can Boost Fluency",
      date: "August 15, 2025",
      excerpt: "Consistency is key. Discover how just 15 minutes of reading daily transforms your learning journey.",
      category: "Motivation",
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
  

    <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
      }}
    >
      <div className="container">
        <h2 className="fw-bold text-center mb-5">Our Blog</h2>
        <div className="row g-4">
          {posts.map((post, i) => (
            <div className="col-md-4" key={i}>
              <div
                className="card h-100 text-white shadow rounded-4"
                style={{
                  background: post.gradient,
                }}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold">{post.title}</h5>
                  <p className="flex-grow-1">{post.excerpt}</p>
                  <a
                    href={post.link}
                    className="btn text-white fw-bold mt-3"
                    style={{
                      background:
                        "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
                      border: "none",
                    }}
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

 

    <section
      className="py-5"
      style={{
         background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
      }}
    >
      <div className="container">
        <div className="row g-4">
          {posts.map((postss, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 shadow rounded-4 border-0 p-3">
                <span className="badge bg-success w-50 mb-2">{postss.category}</span>
                <h5 className="fw-bold">{postss.title}</h5>
                <small className="text-muted">{postss.date}</small>
                <p className="mt-3">{postss.excerpt}</p>
                <a
                  href="#"
                  className="btn text-white fw-bold"
                  style={{
                    background: "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
                    border: "none",
                  }}
                >
                  Read More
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
      export default Blog;