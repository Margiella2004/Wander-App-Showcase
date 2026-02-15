import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
      {/* 
        Phone Frame:
        - Fixed width: 336px
        - Height: 584px
        - Border: 8px solid gray-900 (border-gray-900)
        - Rounded corners: 30px
        - Background inside: #F5F3F0 (from prompt)
        - Overflow hidden to clip content to rounded corners.
        - Relative positioning for absolute children.
      */}
      <div 
        className="relative box-border border-8 border-gray-900 rounded-[30px] overflow-hidden shadow-2xl bg-[#F5F3F0]"
        style={{ width: '336px', height: '584px' }}
      >
        {children}
      </div>
    </div>
  );
}
