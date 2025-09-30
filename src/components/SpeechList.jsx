// Speech.jsx
import React from 'react';
import '../SpeechList.css';
// import picture from '../assets/react.svg';
import photo1 from '../data/images/1.jpg';
import photo2 from '../data/images/2.jpg';
import photo3 from '../data/images/3.jpg';
import photo4 from '../data/images/4.jpg';
import photo5 from '../data/images/5.jpg';
import photo6 from '../data/images/6.jpg';


const images = [
  { id: 1, src: photo1, alt: 'Mô tả hình ảnh 1' },
  { id: 2, src: photo2, alt: 'Mô tả hình ảnh 2' },
  { id: 3, src: photo3, alt: 'Mô tả hình ảnh 3' },
  { id: 3, src: photo4, alt: 'Mô tả hình ảnh 4' },
  { id: 3, src: photo5, alt: 'Mô tả hình ảnh 5' },
  { id: 3, src: photo6, alt: 'Mô tả hình ảnh 6' },
  // Thêm các hình ảnh khác vào đây
];

const SpeechList = () => {
  return (
    <div className="gallery-container animate-fadeIn">
      {images.map(image => (
        <div key={image.id} className="photo-frame">
          <img src={image.src} alt={image.alt} className="photo" />
          <div className="frame-border"></div>
        </div>
      ))}
    </div>
  );
};

export default SpeechList;