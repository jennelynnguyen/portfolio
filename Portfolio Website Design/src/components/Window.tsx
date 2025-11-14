import { useState, useEffect } from 'react';
import { X, Square } from 'lucide-react';
import { motion } from 'motion/react';
import windowsLogo from 'figma:asset/19c58f1dc0d6b9df5c8e9d8124da118062d486cf.png';

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onMinimize?: () => void;
  width?: string;
  height?: string;
  zIndex?: number;
}

export function Window({ id, title, children, onClose, onMinimize, width = '800px', height = '600px', zIndex = 50 }: WindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  // Center window on screen, accounting for mobile
  const getInitialPosition = () => {
    if (typeof window === 'undefined') return { x: 100, y: 60 };
    
    const isMobile = window.innerWidth < 640; // sm breakpoint
    if (isMobile) {
      // Center on mobile
      const modalWidth = Math.min(window.innerWidth - 20, parseInt(width));
      const modalHeight = Math.min(window.innerHeight - 60, parseInt(height));
      return {
        x: (window.innerWidth - modalWidth) / 2,
        y: (window.innerHeight - 40 - modalHeight) / 2
      };
    }
    
    return {
      x: (window.innerWidth - parseInt(width)) / 2,
      y: (window.innerHeight - 40 - parseInt(height)) / 2
    };
  };
  
  const [position, setPosition] = useState(getInitialPosition());
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && !isMaximized) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  // Re-center on window resize for mobile
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 640;
      if (isMobile && !isDragging) {
        setPosition(getInitialPosition());
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="fixed"
      style={{
        left: isMaximized ? 0 : position.x,
        top: isMaximized ? 0 : position.y,
        width: isMaximized ? '100%' : width,
        height: isMaximized ? 'calc(100vh - 40px)' : height,
        maxWidth: isMaximized ? '100%' : '90vw',
        maxHeight: isMaximized ? 'calc(100vh - 40px)' : 'calc(100vh - 60px)',
        zIndex
      }}
    >
      {/* Window */}
      <div className="flex flex-col h-full bg-white border-2 border-t-[#0831D9] border-l-[#0831D9] border-r-[#042F9C] border-b-[#042F9C] rounded-t-lg overflow-hidden shadow-2xl">
        {/* Title Bar */}
        <div
          onMouseDown={handleMouseDown}
          className="flex items-center justify-between h-8 px-2 bg-gradient-to-r from-[#0058E4] to-[#3A96F7] cursor-move select-none"
        >
          <div className="flex items-center gap-2">
            <img src={windowsLogo} alt="" width="16" height="16" />
            <span className="text-white text-sm">{title}</span>
          </div>
          <div className="flex gap-1">
            <button
              className="w-5 h-5 flex items-center justify-center bg-[#2E5FF7] hover:bg-[#1E4FE7] border border-white/30 rounded-sm"
              onClick={onMinimize}
            >
              <span className="text-white pb-1">−</span>
            </button>
            <button
              className="w-5 h-5 flex items-center justify-center bg-[#2E5FF7] hover:bg-[#1E4FE7] border border-white/30 rounded-sm"
              onClick={() => setIsMaximized(!isMaximized)}
            >
              <Square className="w-3 h-3 text-white" />
            </button>
            <button
              className="w-5 h-5 flex items-center justify-center bg-[#E23C3C] hover:bg-[#D22C2C] border border-white/30 rounded-sm"
              onClick={onClose}
            >
              <X className="w-3 h-3 text-white" />
            </button>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="flex items-center h-6 px-2 bg-[#F0EDE5] border-b border-gray-300 text-xs">
          <button className="px-2 py-1 hover:bg-[#F5F2EA]">File</button>
          <button className="px-2 py-1 hover:bg-[#F5F2EA]">Edit</button>
          <button className="px-2 py-1 hover:bg-[#F5F2EA]">View</button>
          <button className="px-2 py-1 hover:bg-[#F5F2EA]">Help</button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-white">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
