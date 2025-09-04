import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../../assets/bar.png";
import img4 from "../../assets/service3.jpg";
import img5 from "../../assets/service4.jpg";
import img6 from "../../assets/service5.jpg";
import car1 from "../../assets/car1.jpg";
import car2 from "../../assets/car2.jpg";
import car3 from "../../assets/car3.jpg";

const Services = () => {
  const navigate = useNavigate();

  const handleClick = (sectionId) => {
    navigate(`/course#${sectionId}`);
  };

  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      src: car1
    },
    {
      src: car2
    },
    {
      src: car3
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <section className="service">
        <section className="inner">
          {/* <img src={logo} className="logo" alt="" /> */}
          <div className="carousel">
            <div className="carousel-ratio-wrapper"> 
              <div className="carousel-container">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`slide ${
                      index === currentSlide ? "active" : ""
                    }`}
                  >
                    <img
                      src={slide.src}
                      className="slide-image"
                    />
                    {/* <div className="slide-caption">
                      <p>{slide.alt}</p>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="head">Discover Our Courses & More</div>
          <div className="bar">
            <img src={img1} alt="service" />
          </div>
          <div className="row1">
            <div>
              <img src={img4} alt="" />
              <div className="type">Asana Regular Classes</div>
              <button className="details" onClick={() => handleClick("card1")}>
                SEE DETAILS
              </button>
            </div>
            <div>
              <img src={img5} alt="" />
              <div className="type">WORKSHOPS </div>
              <button className="details" onClick={() => handleClick("card2")}>
                SEE DETAILS
              </button>
            </div>
            <div>
              <img src={img6} alt="" />
              <div className="type">Personal Yoga Training</div>
              <button className="details" onClick={() => handleClick("card3")}>
                SEE DETAILS
              </button>
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default Services;
