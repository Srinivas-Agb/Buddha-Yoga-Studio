import React from "react";
import img from "../../assets/bar.png";
import Navbar from "../home/Navbar";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <Navbar />
      <section className="about2">
        <section inner>
        <center>
          <p className="head">
            Buddha Yoga Studio – A Space for Balance, Strength & Inner Peace
          </p>
        </center>
        <p>
          Welcome to <strong>Buddha Yoga Studio</strong> , your trusted
          destination for holistic yoga wellness in Hyderabad. Our mission is to
          help individuals achieve harmony between body, mind, and spirit
          through authentic yoga practices and mindful living techniques.
        </p>
        <p>
          At Buddha Yoga Studio, we blend{" "}
          <strong>traditional yogic wisdom with modern wellness needs</strong> ,
          creating programs that suit every individual – from beginners to
          advanced practitioners. Our experienced instructors are passionate
          about guiding you toward a healthier, stress-free, and balanced life.
        </p>
        <p className="sub-head">Why Choose Buddha Yoga Studio?</p>
        <div className="features">
          <p>
            &gt; Authentic Yoga Practices rooted in ancient traditions <br />
            &gt; Certified & Experienced Instructors with years of expertise{" "}
            <br />
            &gt; Peaceful Environment for maximum focus and relaxation <br />
            &gt; Customized Programs for every age and health condition
          </p>
        </div>
        <p className="sub-head">
          Our Philosophy – Life School for Better Living
        </p>
        <div className="features">
          <p>
            At Buddha Yoga Studio, we believe yoga is not just an exercise but a
            <strong> complete lifestyle</strong> . We follow a holistic approach
            focusing on:
          </p>
          <p className="sub-sub-head">
            We follow a holistic approach focusing on:
          </p>
          <p>
            ● <strong> Ahar (Diet)</strong>: Guidance on healthy eating for
            energy and balance <br />● <strong> Vihar (Recreation)</strong>:
            Relaxation techniques to rejuvenate the mind and body <br />●
            <strong> Achar (Behavior)</strong>: Positive habits for a
            disciplined, stress-free life <br />●{" "}
            <strong> Vichar (Thinking)</strong>: Mindfulness practices for
            mental clarity and peace <br />
          </p>
          <p>
            Our goal is to empower you with tools to live a life free of stress,
            illness, and negativity, and instead filled with strength, calmness,
            and positivity.
          </p>
        </div>
        <p className="sub-head">What Makes Us Unique?</p>
        <div className="features">
          <p className="sub-sub-head">
            We offer <strong>specialized yoga programs</strong> that cater to
            modern lifestyle challenges such as:
          </p>
          <p>
            &gt; Stress & Anxiety Management <br />
            &gt; Weight Loss & Power Yoga <br />
            &gt; Therapeutic Yoga for Back Pain, Joint Issues, and Breathing
            Disorders <br />
            &gt; Pregnancy Yoga for expecting mothers <br />
            &gt; Meditation & Mindfulness Training <br />
            &gt; Workshops for Thyroid, Digestion, and Overall Wellness{" "}
          </p>
          <p>
            Our approach combines{" "}
            <strong>
              practical yoga techniques, breathing practices, meditation, and
              lifestyle coaching
            </strong>{" "}
            so you can integrate yoga into daily life.
          </p>
        </div>
        <p className="sub-head">Join Buddha Yoga Studio Today!</p>

        <div className="features">
          <p>
            Take the first step toward a healthier, balanced, and happier life.{" "}
            <Link to="/contact">Book your free demo</Link>
            &nbsp; class and experience the difference yoga can make!{" "}
          </p>
        </div>
      </section>
      </section>
    </>
  );
};

export default About;
