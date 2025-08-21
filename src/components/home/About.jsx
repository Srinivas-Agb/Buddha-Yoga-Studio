import React from 'react';
import img  from '../../assets/bar.png'

const About = () => {
  return (
    <section className="about">
      <section className='inner'>
      <p>
        <strong>Buddha Yoga Studio</strong>, an abode of holistic Yoga wellness in the capital of Telangana.
      </p>
      <p className='title'>
         Your Journey to Inner Strength Starts Here
      </p>
      <p>
        In a world full of noise and chaos, finding a moment of calm has become a luxury. At Buddha Yoga Studio, we create that sanctuary for you. Imagine starting your day with deep breaths, gentle movements, and a sense of clarity that stays with you all day. Our mission is simple – to guide you toward a life where stress fades, energy flows, and balance becomes second nature.
      </p>
      <p className='title'>
        More Than Yoga – It’s a Lifestyle of Wellness
      </p>
      <p>
        Yoga is not just about postures; it’s about transforming how you live, think, and feel. That’s why Buddha Yoga Studio offers more than physical practice – we offer a path to complete well-being. Through personalized sessions, mindful breathing, and guided meditation, we help you discover the best version of yourself. Whether your goal is fitness, stress relief, or inner peace, your transformation begins here.
      </p>
       <div className='bar'><img src={img} alt="service" /></div>
        <h2> Buddha Yoga Studio – LIFE SCHOOL FOR BETTER LIVING</h2>
      <p>
        The Buddha Yoga Studio is designed to equip you with better living. We teach, train, and practice authentic classical yoga outlined by Sage Patanjali thousands of years ago. All aspects of better living and wellness are covered and four life-giving aspects are nurtured i.e. Ahar (Diet), Vihar (Recreation), Achar (Behavior), and Vichar (Thinking Process).
      </p>
      <p>
        <strong>Unique Buddha Yoga Studio Techniques</strong> are also taught, but they become tributary when the transformation is occurring at a much deeper level in terms of values, inspirations, attitudes, and conduct. Yogic living can help re-establish the homeostatic equilibrium, and dealing with disease then becomes a natural import of yogic life.
      </p>
      <p>
        Our practical applications of Yogic ideals in daily life include the simple philosophies behind the techniques of Yoga that contribute to better living that is free of illness and a truly transformed you!
      </p>
      <p>
        We take great pride in the fact that we have adapted traditional yogic practices to address and resolve the challenges of a global, modern and even ‘woke’ world.
      </p>
      </section>
    </section>
  );
};

export default About;
