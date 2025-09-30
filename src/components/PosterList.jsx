// Speech.jsx
import React from 'react';
import '../SpeechList.css';
// import picture from '../assets/react.svg';
import photo7 from '../data/images/7.png';
import photo8 from '../data/images/8.png';
import photo9 from '../data/images/9.png';
import photo10 from '../data/images/10.png';
import photo11 from '../data/images/11.png';


const images = [
  { id: 1, src: photo7, alt: 'Mô tả hình ảnh 1' },
  { id: 2, src: photo8, alt: 'Mô tả hình ảnh 2' },
  { id: 3, src: photo9, alt: 'Mô tả hình ảnh 3' },
  { id: 3, src: photo10, alt: 'Mô tả hình ảnh 4' },
  { id: 3, src: photo11, alt: 'Mô tả hình ảnh 5' },
  // Thêm các hình ảnh khác vào đây
];

const PosterList = () => {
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

export default PosterList;