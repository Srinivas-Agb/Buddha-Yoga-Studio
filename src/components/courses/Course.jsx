import React, { useEffect } from "react";
import Navbar from "../home/Navbar";
import img1 from "../../assets/service3.jpg";
import img11 from "../../assets/service31.jpeg";
import img12 from "../../assets/service32.jpeg";
import img2 from "../../assets/service4.jpg";
import img3 from "../../assets/service5.jpg";
import img4  from '../../assets/service1.jpg'
import img5  from '../../assets/service2.jpg'
import { Link, useLocation } from "react-router-dom";

const Course = () => {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (id) {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <>
      <Navbar />
      <section className="course">
        <section className="inner">
          <div className="head">Our Courses</div>
           <div className='row1'>
                <div>
                    <img src={img4} alt="service" />
                  
                </div>
                <div>
                    <img src={img5} alt="service" />
                   
                </div>
            </div>
             <div id="card4">
            <p className="heading">Thrive360: Wellness for Mind, Body & Life</p>
            <div className="benefits">
              <div className="card">
                <div className="title">Anxiety & Stress Relief</div>
                <div className="content">
                  Experience peace of mind with our tailored anxiety and stress
                  relief programs. We combine natural therapies, guided
                  relaxation, and mental clarity practices to help you regain
                  balance and emotional control. Live calmer, think clearer, and
                  sleep better.
                </div>
              </div>
              <div className="card">
                <div className="title">Phobia/Depression Management</div>
                <div className="content">
                  Overcome fears and break free from depression through
                  personalized, compassionate support. Our methods target
                  emotional healing, cognitive reframing, and confidence
                  rebuilding, guiding you toward a more positive and empowered
                  life.
                </div>
              </div>
              <div className="card">
                <div className="title">
                  Obsessive-Compulsive Disorder Support
                </div>
                <div className="content">
                  Manage OCD symptoms with structured, evidence-based
                  techniques. We offer support systems that reduce compulsions,
                  improve focus, and ease distress, helping you restore daily
                  functionality and mental freedom.
                </div>
              </div>
              <div className="card">
                <div className="title">Sleep Issue Solutions</div>
                <div className="content">
                  Say goodbye to restless nights with holistic solutions for
                  better sleep. We address root causes like stress, anxiety, and
                  lifestyle patterns to help you enjoy deep, uninterrupted rest
                  naturally.
                </div>
              </div>
              <div className="card">
                <div className="title">Relationship & Workplace Challenges</div>
                <div className="content">
                  Navigate relationship stress and workplace conflicts with
                  professional guidance. Learn effective communication,
                  boundary-setting, and emotional intelligence skills to foster
                  healthier personal and professional connections.
                </div>
              </div>
              <div className="card">
                <div className="title">
                  Negative Thoughts & Concentration Difficulties
                </div>
                <div className="content">
                  Rewire your mind and regain focus with our mind-training
                  programs. We help eliminate recurring negative thoughts and
                  improve concentration through cognitive strategies,
                  mindfulness, and lifestyle adjustments.
                </div>
              </div>
              <div className="card">
                <div className="title">
                  Children’s Physiology & Behavior Issues
                </div>
                <div className="content">
                  Support your child’s growth with our child-friendly behavioral
                  and physiological care plans. We address issues like
                  hyperactivity, mood swings, and learning difficulties through
                  expert interventions and family guidance.
                </div>
              </div>
              <div className="card">
                <div className="title">Gadget Addiction Management</div>
                <div className="content">
                  Break free from screen dependency with structured digital
                  detox plans. Our approach improves mental clarity, sleep
                  patterns, and real-life engagement, restoring a healthy
                  tech-life balance.
                </div>
              </div>
              <div className="card">
                <div className="title">Thyroid Balance & Hormonal Wellness</div>
                <div className="content">
                  Restore hormonal harmony and manage thyroid issues naturally.
                  Our personalized wellness plans focus on diet, stress
                  management, and lifestyle changes to boost energy and improve
                  overall well-being.
                </div>
              </div>
              <div className="card">
                <div className="title">Breathing & Digestion Issues</div>
                <div className="content">
                  Improve your breath and gut health with integrated healing
                  techniques. We offer therapeutic guidance for respiratory and
                  digestive concerns, promoting better energy, immunity, and
                  internal balance.
                </div>
              </div>
              <div className="card">
                <div className="title">Back Pain, Joint Pain Relief</div>
                <div className="content">
                  Relieve chronic pain through customized physical therapy,
                  posture correction, and holistic care. We target the root
                  cause of joint and back pain to improve mobility and restore
                  comfort.
                </div>
              </div>
               <div className="card">
                <div className="title">Weight Loss Programs</div>
                <div className="content">
                  Achieve sustainable weight loss with science-backed, personalized programs. We focus on metabolism, nutrition, and activity plans designed for long-term results without compromising your health.
                </div>
              </div>
            </div>
          </div>
          <div className="card" id="card1">
            <p className="heading">Regular Yoga Classes for a Balanced Life </p>
            <div className="down">
              <div className="images">
                <img src={img1} alt="" />
                <img src={img11} alt="" />
                <img src={img12} alt="" />
              </div>
              <div className="right">
                <p className="content">
                  Our regular yoga classes are designed to help you achieve
                  physical fitness, mental clarity, and emotional stability.
                  Perfect for beginners and experienced practitioners, these
                  sessions cover Hatha Yoga, Vinyasa Flow, Pranayama, and
                  Meditation techniques to improve flexibility, strength, and
                  focus.
                </p>
                <p className="sub-head"> Highlights:</p>
                <p>&gt; Daily sessions in a peaceful environment </p>
                <p>&gt; Personalized guidance by certified instructors</p>
                <p>
                  &gt; Perfect for stress relief, weight loss, and overall
                  wellness{" "}
                </p>
                <p className="content">
                  Our regular yoga classes include a variety of asanas and
                  breathing exercises designed to improve strength, flexibility,
                  and overall well-being. These sessions help reduce stress,
                  enhance immunity, and promote a healthy lifestyle.
                </p>
                <p className="sub-head">Benefits of Regular Yoga Practice: </p>
                <p>&gt; Improves flexibility & posture </p>
                <p>&gt; Boosts energy & immunity </p>
                <p>&gt; Reduces anxiety & stress levels </p>
                <p>&gt; Supports weight management </p>

                <p className="sub-head"> Who Can Join? </p>
                <p>&gt; Beginners who want to learn yoga basics </p>
                <p>&gt; Fitness enthusiasts seeking holistic health </p>
                <p>&gt; Individuals with sedentary lifestyles</p>
                <p className="suggestion">
                  Join Our Daily Classes –
                  <Link to="/contact">Book a free demo now!</Link>
                </p>
              </div>
            </div>
          </div>

          <div className="card" id="card2">
            <p className="heading">Special Yoga & Wellness Workshops</p>
            <div className="down">
              <div className="images">
                <img src={img2} alt="" />
              </div>
              <div className="right">
                <p className="content">
                  Our workshops are tailored to provide deep learning
                  experiences for specific health and lifestyle challenges.
                  Whether it's a weekend detox program, power yoga for weight
                  loss, or mindfulness training, our workshops offer intensive
                  sessions with practical techniques you can implement in daily
                  life.
                </p>
                <p className="sub-head"> Highlights:</p>
                <p>&gt; Weight Management & Slimming Programs</p>
                <p>&gt; Stress Relief & Meditation Bootcamps</p>
                <p>
                  &gt; Workshops for Thyroid Balance, Back Pain, and Breathing
                  Issues{" "}
                </p>
                <p className="suggestion">
                  {" "}
                  Explore Upcoming Workshops –
                  <Link to="/contact">Book a free demo now!</Link>
                </p>
              </div>
            </div>
          </div>

          <div className="card" id="card3">
            <p className="heading">
              {" "}
              Personalized Yoga Training for Your Unique Needs{" "}
            </p>
            <div className="down">
              <div className="images">
                <img src={img3} alt="" />
              </div>
              <div className="right">
                <p className="content">
                  Achieve your wellness goals with one-on-one personal yoga
                  training at our studio. Designed for individuals seeking
                  focused attention and a customized approach, these sessions
                  are perfect for specific health goals, fitness improvement,
                  therapeutic needs, or pregnancy yoga.
                </p>
                <p className="sub-head"> Highlights:</p>
                <p>
                  &gt; Tailored yoga plans based on your fitness and health
                  objectives{" "}
                </p>
                <p>&gt; Dedicated instructor for personalized guidance</p>
                <p>&gt; Flexible scheduling to match your routine</p>
                <p className="suggestion">
                  {" "}
                  Start Your Personal Yoga Journey –
                  <Link to="/contact">Book a free demo now!</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default Course;
