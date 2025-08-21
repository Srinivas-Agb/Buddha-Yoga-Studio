import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./components/home/Home";
import About from "./components/about/About";
import Course from "./components/courses/Course";
import Gallery from "./components/gallery/Gallery";
import Contact from "./components/contact/Contact";
import Testimonials from "./components/testimonials/Testimonials";
import Blog from "./components/blog/Blog";
import WhatsApp from "./components/Whatsapp";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/course" element={<Course />}></Route>
          <Route path="/gallery" element={<Gallery />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/test" element={<Testimonials />}></Route>
          <Route path="/blog" element={<Blog />}></Route>
        </Routes>
      </Router>
      <WhatsApp />
    </>
  );
};

export default App;
