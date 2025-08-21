import React from "react";
import logo from "../../assets/logo.png";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <>
      <section className="hero">
        <section className="inner">
          <div className="image">
            <img src={logo} className="logo" alt="Buddha Yoga" />
          </div>
          <div className="head animate">
            <p>
              Find Your Inner Peace at <br /> Buddha Yoga Studios
            </p>
          </div>
          <div className="body animate">
            <p>
              Experience yoga in its purest form – a balance of body, breath,
              and mindfulness.
            </p>
          </div>
        </section>
      </section>
    </>
  );
};

export default Hero;
