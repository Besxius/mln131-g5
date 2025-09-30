import React from 'react'
import ai from '../data/video/ai.mp4'

// ĐỊNH NGHĨA VIDEO LOCAL
// Quan trọng: Bạn PHẢI thay thế đường dẫn này bằng đường dẫn/biến import thực tế
// của file video trong thư mục dự án của bạn (ví dụ: import localAIDemoVideo from './assets/ai_demo.mp4';)

const AIList = () => (
  <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-pink-500 animate-fadeIn">
    <h3 className="text-2xl font-bold text-gray-800 mb-4">Video được tạo bằng trí tuệ nhân tạo (AI)</h3>
    
    <div className="rounded-xl shadow-2xl overflow-hidden bg-black">
      {/* Thẻ <video> được sử dụng để chèn video từ local */}
      <video 
        controls // Hiển thị các nút điều khiển (Play/Pause, âm lượng,...)
        className="w-full h-auto" // Đảm bảo video hiển thị đầy đủ trong container
      >
        {/* Sử dụng biến đã định nghĩa cho thuộc tính src */}
        <source src={ai} type="video/mp4" />
        {/* Fallback cho trình duyệt không hỗ trợ */}
        Trình duyệt của bạn không hỗ trợ thẻ video.
      </video>
    </div>
  </div>
);

export default AIList