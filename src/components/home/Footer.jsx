import React from "react";
import img1 from "../../assets/fb.png";
import img2 from "../../assets/ig.png";
import img3 from "../../assets/yt.png";
import img10 from "../../assets/flower.png";

const Footer = () => {
  return (
    <>
      <section className="footer">
        <div className="bar"></div>
        <div className="head" >
          Buddha Yoga Studio <br /> <span>Vanasthalipuram</span>
        </div>
        <div className="small-bar"></div>
        <div className="address">
         <span className="highlight"> Phone:</span> +919542973829  <br />
           phase 1, near Complex, H.No.6-1-475, Plot No.C-90, Residential Complex, Ramalayam Rd, Vanasthalipuram, Telangana 500070
        </div>
          <ul className="list">
            <li>
              <a href="https://m.facebook.com/buddhayogastudio/" target="_blank">
              <img src={img1} alt="" />
              </a>
            </li>
            <li>
               <a href="https://www.instagram.com/you_can_be_a_yogi?igsh=dGZ5dHE0NXIwYWtp" target="_blank">
              <img src={img2} alt="" />
              </a>
            </li>
             <li>
               <a href="https://www.youtube.com/@Buddha-Yoga-Studios" target="_blank">
              <img src={img3} alt="" />
              </a>
            </li>
          </ul>
        <div className="lower-text">Privacy Policy | Terms & Conditions</div>
        <div className="bar"></div>
        <div>© Copyright © 2025  Buddha Yoga Studio, Vanasthalipuram. All rights reserved.</div>
      </section>
    </>
  );
};

export default Footer;
