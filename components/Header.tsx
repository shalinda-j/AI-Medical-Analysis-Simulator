
import React from 'react';

interface HeaderProps {
    onClearSession: () => void;
}

const StethoscopeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h.5A2.5 2.5 0 0021.5 5.5V3.935m-13.483 0A9.023 9.023 0 0112 3c2.761 0 5.255 1.22 7.017 3.135m-14.034 0a9.023 9.023 0 00-1.966 3.135" />
    </svg>
);

const RefreshIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 16l-1.5-1.5" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ onClearSession }) => {
  return (
    <div className="flex items-start justify-between pb-4 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <StethoscopeIcon />
        <div>
          <h1 className="text-xl font-bold text-gray-800">AI Medical Analysis Simulator</h1>
          <p className="text-sm text-gray-500">v2.0 - Powered by Gemini 2.5 Pro</p>
        </div>
      </div>
       <button 
        onClick={onClearSession}
        className="flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        aria-label="Start new session"
      >
          <RefreshIcon />
          New Session
      </button>
    </div>
  );
};
