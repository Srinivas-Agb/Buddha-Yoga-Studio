import React from 'react';
import img1  from '../../assets/gal1.jpeg'
import img2  from '../../assets/gal2.jpg'
import img3  from '../../assets/gal3.jpeg'
import img4  from '../../assets/gal4.jpeg'
import img5  from '../../assets/gal5.jpeg'
import img6  from '../../assets/gal6.jpeg'
import img7  from '../../assets/gal7.jpg'
import img8  from '../../assets/gal8.jpg'
import img9  from '../../assets/gal9.jpg'
import img10 from '../../assets/flower.png'
import img11  from '../../assets/gal10.jpg'
import img12  from '../../assets/gal11.png'
import img13  from '../../assets/gal12.jpg'
import img14  from '../../assets/gal13.jpg'
import img15  from '../../assets/gal14.jpg'
import img16  from '../../assets/gal15.jpg'
import Navbar from '../home/Navbar';


const Gallery = () => {
  const images = [img1, img2, img3, img4, img5, img6,img7,img8,img9,img11,img12,img13,img14,img15,img16];

  return (
    <>
    <Navbar/>
    <section className='gallery'>
        <div className='head'>Our Gallery</div>
        <div className='sub'>Check our albums of various events and activities.</div>
        <section className="gallery-wrapper">
      {images.map((img, index) => (
        <div key={index} className="gallery-item">
          <img src={img} alt={`Gallery ${index + 1}`} />
        </div>
      ))}
    </section>
    </section>
    </>
  );
};

export default Gallery;
