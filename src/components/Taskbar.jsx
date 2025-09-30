// src/components/Taskbar.jsx
import React from 'react';
import '../App.css';

const Taskbar = ({ activeTab, setActiveTab }) => {
  const tabs = ['thông tin', 'speech', 'poster', 'video', 'vụ án', 'ai'];

  const getButtonClasses = (tabName, isFirst, isLast) => {
    const baseClasses = `
      flex-grow text-white font-semibold flex items-center justify-center 
      transition-all duration-300 h-full
    `;
    const activeClasses = 'bg-gradient-to-br from-blue-600 via-gray-600 to-blue-600 shadow-md';
    const inactiveClasses = 'bg-transparent hover:bg-gray-700';

    let roundedClasses = '';
    if (isFirst) {
      roundedClasses = 'rounded-l-3xl';
    } else if (isLast) {
      roundedClasses = 'rounded-r-3xl';
    }

    return `${baseClasses} ${roundedClasses} ${activeTab === tabName ? activeClasses : inactiveClasses}`;
  };

  return (
    <div className="bg-gradient-to-br from-blue-900 via-gray-700 to-blue-900 top-0 left-0 w-full h-14 shadow-lg z-50 flex rounded-3xl my-6 animate-fadeIn">
      <div className="flex w-full h-full">
        {tabs.map((tab, index) => {
          const isFirst = index === 0;
          const isLast = index === tabs.length - 1;
          
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={getButtonClasses(tab, isFirst, isLast)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Taskbar;