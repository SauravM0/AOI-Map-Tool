import React from 'react';

export const LeftRail: React.FC = () => {
  return (
    <div className="w-[60px] bg-gray-900 flex flex-col items-center py-4 h-full text-gray-400 shrink-0">
      {/* Top: Logo / Arrow */}
      <div className="mb-8">
        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
          {/* Placeholder icon */}
          <span className="text-xs">A</span>
        </div>
      </div>

      {/* Middle: Navigation Icons */}
      <div className="flex flex-col gap-6 flex-1">
        <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 transition-colors" />
        <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 transition-colors" />
        <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 transition-colors" />
      </div>

      {/* Bottom: User/Profile */}
      <div className="mt-auto">
        <div className="w-8 h-8 bg-gray-700 rounded-full cursor-pointer hover:bg-gray-600 transition-colors" />
      </div>
    </div>
  );
};
