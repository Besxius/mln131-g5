import { useState, useEffect, useRef } from 'react';
import { Home, RefreshCcw, LayoutDashboard, Star, BotIcon } from 'lucide-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSections, setAnimatedSections] = useState(new Set());
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stagger animations for different sections
          setTimeout(() => {
            [0, 1, 2].forEach((index) => {
              setTimeout(() => {
                setAnimatedSections(prev => new Set([...prev, index]));
              }, index * 300);
            });
          }, 200);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={sectionRef} className="bg-gradient-to-br from-blue-900 via-white-900 to-blue-900 text-white relative overflow-hidden rounded-3xl shadow-lg mt-6">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-20 w-32 h-32 bg-red-800 rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-20 right-32 w-24 h-24 bg-amber-800 rounded-full opacity-15 animate-float stagger-2"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-red-700 rounded-full opacity-20 animate-pulse-slow"></div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Course info */}
            <div className={`transform transition-all duration-800 ${animatedSections.has(0) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="group">
                <h3 className="text-2xl font-bold mb-4 text-gradient hover-scale inline-block">
                  <span className="bg-gradient-to-r from-red-400 to-amber-400 bg-clip-text text-transparent">
                    Chủ Nghĩa Xã Hội Khoa Học
                  </span>
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed animate-fade-in-up stagger-1">
                  Trang web về phòng chống tham nhũng
                </p>
                <div className="space-y-3 text-sm text-gray-400">
                  <div className="flex items-center gap-3 animate-fade-in-left stagger-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                    <p><strong className="text-red-400">Môn học:</strong> MLN131</p>
                  </div>
                  <div className="flex items-center gap-3 animate-fade-in-left stagger-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                    <p><strong className="text-amber-400">Nhóm:</strong> Nhóm 5</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick links */}
            <div className={`transform transition-all duration-800 delay-200 ${animatedSections.has(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h4 className="text-lg font-semibold mb-6 text-white relative">
                Thành viên nhóm
                <div className="absolute -bottom-2 left-0 w-140 h-0.5 bg-gradient-to-r from-red-400 to-amber-400 animate-shimmer"></div>
              </h4>
              <ul className="space-y-3 text-gray-300">
                <li className={`animate-fade-in-right`}>
                  Nguyễn Lê Thu Hằng
                </li>
                <li className={`animate-fade-in-right`}>
                  Nguyễn Hạnh Duyên
                </li>
                <li className={`animate-fade-in-right`}>
                  Bùi Ngọc Nhi
                </li>
                <li className={`animate-fade-in-right`}>
                  Lê Đức Trọng
                </li>
              </ul>
            </div>
          </div>

          {/* Animated Divider */}
          <div className="relative mb-8">
            <div className="border-t border-gray-700"></div>
            <div className="absolute inset-0 border-t border-gradient animate-shimmer opacity-50"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
