import React from 'react';

import ytvideo from "../../assets/ytvideo.mp4";


const YtVideo = () => {
  return (
    <section className='video'>
    <div className="video-container">
  <video className="iframe" controls>
  <source src={ytvideo} type="video/mp4" />
</video>
    </div>
    </section>
  );
};

export default YtVideo;