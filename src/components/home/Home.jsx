import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Services from './Services'
import About from './About'
import Contact from './Contact'
import Footer from './Footer'
import YtVideo from './YtVideo'
import Certificates from './Certifications'
import Hero from './Hero'


const Home = () => {

  return (
    <>
    <Navbar/>
    <Hero/>
    <Services/>
    <About/>
    <YtVideo/>
    <Certificates/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default Home