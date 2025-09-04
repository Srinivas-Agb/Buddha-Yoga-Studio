import React from "react";


const YtVideo = () => {
  return (
    <section className="video">
      <div className="video-container">
        <video className="iframe" controls>
          <source src="/ytvideo1.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="para">
        <h2 className="head">The Fast-Paced Life We Live</h2>
        <p className="content">
          In today’s busy world, life is moving at a relentless pace. We wake up
          early, rush to get ready, hurry to the office, and by evening return
          home only to prepare for sleep. For many, this has become the daily
          routine.
        </p>
        <p className="content">
          But here’s the real question — are we setting aside even 30 minutes a
          day for the exercise our body truly needs? Unfortunately, for most
          people, the answer is no.
        </p>
        <h2 className="head">For Office-Goers and Desk Workers</h2>
        <p className="content">
          Those who spend long hours sitting at their desks often believe they
          have no time for fitness. But fitness experts say otherwise — exercise
          is still possible right from your chair.
        </p>
        <h2 className="chair">
          Chair Exercises - FITNESS WITHOUT LEAVING YOUR SEAT
        </h2>
        <p className="content">
          While balancing professional responsibilities, one can perform simple
          and effective exercises without even standing up. These chair-based
          workouts not only save time but also bring significant health
          benefits.
        </p>
      </div>
      <div className="video-container">
        <video className="iframe" controls>
          <source src="ytvideo2.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
};

export default YtVideo;
