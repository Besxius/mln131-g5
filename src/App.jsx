import './App.css'
import { useState } from 'react'
import Footer from './components/footer.jsx'
import Header from './components/Header.jsx'
import Taskbar from './components/Taskbar.jsx'
import SpeechList from './components/SpeechList.jsx'
import VideoList from './components/VideoList.jsx'
import CriminalCaseList from './components/CriminalCaseList.jsx'
import PosterList from './components/PosterList.jsx'
import AIList from './components/AIList.jsx'
import Information from './components/Information.jsx'

function App() {
  const [activeTab, setActiveTab] = useState('thông tin');

  const renderContent = () => {
    switch (activeTab) {
      case 'thông tin':
        return <Information />;
      case 'speech':
        return <SpeechList />;
      case 'poster':
        return <PosterList />;
      // Thêm các case khác cho các tab còn lại
      case 'video':
        return <VideoList />;
      case 'vụ án':
        return <CriminalCaseList />;
      case 'ai':
        return <AIList />;
      default:
        return <h2>Vui lòng chọn một tab</h2>;
    }
  };


  return (
    <>
      <div className="min-h-screen relative">
        {/* Header component */}
        <Header />
        <Taskbar activeTab={activeTab} setActiveTab={setActiveTab} />
        {/* Gallery components */}
        <main className="bg-gradient-to-br from-blue-900 via-gray-600 to-blue-900 mt-6 w-full rounded-3xl shadow-lg">
          {renderContent()}
        </main>
      </div>
      <Footer />

      {/* Enhanced back-to-top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-7 w-14 h-14 bg-gradient-to-br from-blue-500 to-white-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover-lift hover-glow z-40 group"
        aria-label="Về đầu trang"
      >
        <svg className="w-6 h-6 mx-auto transition-transform duration-300 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>

        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping"></div>
      </button>
    </>
  )
}

export default App
