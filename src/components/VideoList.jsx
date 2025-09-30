import React from 'react'
import EmbedVideo from './EmbedVideo';

const VideoList = () => {
  const videos = [
    { id: 'G0kdMY0PReM', title: 'Những phát ngôn ấn tượng của Tổng Bí thư Nguyễn Phú Trọng | VTV24' },
  ];

  return (
    <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-green-500 animate-fadeIn">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Danh sách Video Clip</h3>
      <p className="text-gray-600 mb-8">Các video tư liệu về Chủ nghĩa xã hội và các vấn đề liên quan.</p>
      
      {/* Grid hiển thị 2 cột trên desktop, 1 cột trên mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video) => (
          <div key={video.id}>
            <EmbedVideo videoId={video.id} title={video.title} />
            <p className="mt-3 text-lg font-medium text-gray-700">{video.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoList