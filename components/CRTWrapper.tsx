import React from 'react';

interface CRTWrapperProps {
  children: React.ReactNode;
  intensity?: 'low' | 'high';
}

export const CRTWrapper: React.FC<CRTWrapperProps> = ({ children, intensity = 'low' }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-[#33ff33] selection:bg-[#33ff33] selection:text-black">
      {/* CRT Overlay Effects */}
      <div className="absolute inset-0 z-40 pointer-events-none bg-[radial-gradient(circle,rgba(18,16,16,0)_50%,rgba(0,0,0,0.9)_100%)]" />
      <div className="absolute inset-0 z-40 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" style={{ backgroundSize: '100% 2px, 3px 100%' }} />
      <div className="scanline" />
      
      {/* Main Content Area */}
      <div className={`relative z-10 w-full h-full p-4 md:p-12 flex flex-col ${intensity === 'high' ? 'crt-flicker' : ''}`}>
        <div className="w-full max-w-4xl mx-auto h-full flex flex-col relative">
           {children}
        </div>
      </div>
      
      {/* Glow Effect */}
      <style>{`
        .text-glow {
          text-shadow: 0 0 5px rgba(51, 255, 51, 0.5), 0 0 10px rgba(51, 255, 51, 0.3);
        }
        .border-glow {
          box-shadow: 0 0 10px rgba(51, 255, 51, 0.2), inset 0 0 10px rgba(51, 255, 51, 0.1);
        }
      `}</style>
    </div>
  );
};