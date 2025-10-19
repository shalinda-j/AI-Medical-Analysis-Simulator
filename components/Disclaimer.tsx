
import React from 'react';

const WarningIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-4a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
  </svg>
);

export const Disclaimer: React.FC = () => {
  return (
    <div className="mt-auto p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
      <div className="flex items-start">
        <WarningIcon />
        <div>
          <h3 className="font-bold mb-1">IMPORTANT DISCLAIMER</h3>
          <p>AI simulation for educational/development ONLY. NOT for real medical use—consult professionals. Use anonymized/synthetic data; comply with HIPAA/GDPR.</p>
        </div>
      </div>
    </div>
  );
};
