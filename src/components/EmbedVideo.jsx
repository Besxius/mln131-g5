import React from 'react'

// Component nhúng video YouTube
const EmbedVideo = ({ videoId, title }) => {
  const videoUrl = `https://www.youtube.com/embed/${videoId}`;
  return (
    <div className="relative pt-[56.25%] rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
      {/* 56.25% là tỷ lệ 16:9, giúp video luôn giữ tỷ lệ khung hình */}
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={videoUrl}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default EmbedVideo