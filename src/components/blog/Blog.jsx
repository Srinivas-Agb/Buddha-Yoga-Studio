import React from "react";
import Navbar from "../home/Navbar";
import img1 from "../../assets/yoga1.jpg";
import img2 from "../../assets/yoga2.jpg";
import img3 from "../../assets/yoga3.jpg";
import Footer from "../home/Footer";
import BlogChild from "./BlogChild";

const Blog = () => {
  
          let title1="Yoga for Weight Loss: Myth or Reality";
          let content1=`Can yoga really help you lose weight? Or is it just about
                  relaxation? This is one of the most common questions we hear
                  from beginners. In this blog, we break down the truth about
                  yoga and weight loss – what works, what doesn’t, and how you
                  can get results.`

          let title2=` The Science Behind Pranayama: Why Breathing Right Changes
                  Everything`

          let content2=`  We breathe every second, yet most of us never think about it.
                  Pranayama, the ancient art of controlled breathing, is more
                  than just an exercise – it’s a science that impacts your mind,
                  body, and energy. Let’s explore how this powerful technique
                  can transform your health and well-being.`

                  let title3=` Improve Creativity with These Four Things – The Yoga Way`
                  let content3=`Creativity isn’t just for artists—it’s for everyone. Whether
                  you’re solving problems at work, writing a story, or finding
                  new ways to manage life, creativity keeps your mind active and
                  inspired. But stress, mental fatigue, and a cluttered mind
                  often block this natural flow. The good news? Yoga can help!
                  Through movement, breath, and mindfulness, yoga unlocks
                  creativity by bringing clarity and balance to your thoughts.
                  Here are four powerful ways yoga can boost your
                  creative potential.`

  return (
    <>
      <Navbar />
      <section className="blog">
        <section className="inner">
          <BlogChild image={img1} date="27" month="Sep" title={title1} content={content1} time="07:56" type="Yoga Life" name="BYS" like="7 Likes" comment="5 Comments"/>
           <BlogChild image={img2} date="18" month="Sep" title={title2} content={content2} time="13:05" type="Yoga Life" name="BYS" like="6 Likes" comment="3 Comments"/>
            <BlogChild image={img3} date="27" month="Mar" title={title3} content={content3} time="08:26" type="Yoga Life" name="BYS" like="7 Likes" comment="5 Comments"/>
        </section>
      </section>
      <Footer />
    </>
  );
};

export default Blog;
