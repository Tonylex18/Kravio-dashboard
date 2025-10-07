import React from 'react';
import Sidebar from '../Sidebar';

const PageLayout = ({ title, children, className = "" }) => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className={`p-6 ${className}`}>
          {title && (
            <h1 className="text-2xl font-bold text-gray-900 mb-6">{title}</h1>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
