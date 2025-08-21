import React, { useState } from "react";
import cer1 from "../../assets/cer1.jpg";
import cer2 from "../../assets/cer2.jpg";
import cer3 from "../../assets/cer3.jpg";
import cer4 from "../../assets/cer4.jpg";
import cer5 from "../../assets/cer5.jpg";
import cer6 from "../../assets/cer6.jpg";
import cer7 from "../../assets/cer7.png";

const images = [cer4, cer2, cer3, cer6, cer5, cer1];

const Certificates = () => {
  return (
    <>
        <section className="certificates">
          <div className="head">Our Certifications</div>
          <section className="certificate-wrapper">
            {images.map((img, index) => (
              <div key={index} className="certificate-item">
                <img src={img} alt={`Gallery ${index + 1}`} />
              </div>
            ))}
          </section>
          <div className="last"><img src={cer7} alt="" /></div>
        </section>
    </>
  );
};

export default Certificates;
