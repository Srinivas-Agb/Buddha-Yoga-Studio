import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../../assets/logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');
  const [scrolled, setScrolled] = useState(false);

  const handleLinkClick = (path) => {
    setActiveLink(path);
    setIsMenuOpen(false); // Close menu after click (for mobile)
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/course", label: "Course" },
    { path: "/test", label: "Testimonials" },
    { path: "/gallery", label: "Gallery" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact Us" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };


useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY >50);

  onScroll(); // ✅ run once on mount to set the correct initial state
  window.addEventListener('scroll', onScroll, { passive: true });

  return () => window.removeEventListener('scroll', onScroll);
}, []);


  
return (
  <section className={`navbar ${scrolled ? 'scrolled' : ''}`}>
    <section className='inner'>
      { <img src={img1} alt="Logo" className="logo" />}
      <div className='hamburger' onClick={toggleMenu}>
        <span className='hamburger-line'></span>
        <span className='hamburger-line'></span>
        <span className='hamburger-line'></span>
      </div>
      <ul id='links' className={`ul ${isMenuOpen ? 'open' : ''}`}>
        {navLinks.map(({ path, label }) => (
          <li key={path}>
            <Link
              to={path}
              className={activeLink === path ? 'active' : ''}
              onClick={() => handleLinkClick(path)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </section>
);

};
export default Navbar; 

