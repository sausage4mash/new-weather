import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-slate-900 text-white selection:bg-blue-500/30">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
         {/* Base Gradient */}
         <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950" />
         
         {/* Animated Blobs */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600 blur-[128px] animate-[pulse_8s_ease-in-out_infinite]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-600 blur-[128px] animate-[pulse_10s_ease-in-out_infinite_reverse]" />
            <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-indigo-600 blur-[100px] opacity-60" />
         </div>
         
         {/* Noise overlay for texture */}
         <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {children}
      </div>
    </div>
  );
};