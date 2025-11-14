import { useState, useEffect } from 'react';
import windowsLogo from 'figma:asset/19c58f1dc0d6b9df5c8e9d8124da118062d486cf.png';
import figmaLogo from 'figma:asset/c5c5e2a4524376d012dbc708270786b0fd81f532.png';
import ieLogo from 'figma:asset/048cc5ca2c8fa94dad3d64c2e3d4c6e585a18fa3.png';
import recycleBinIcon from 'figma:asset/9754a8931bf0debabf263a43bf97bbff9dd8bde9.png';
import { FolderIcon } from './FolderIcon';
import { AppIcon } from './AppIcon';

interface TaskbarWindow {
  id: string;
  title: string;
  isMinimized: boolean;
  type: string;
}

interface TaskbarProps {
  openWindows: TaskbarWindow[];
  onStartClick: () => void;
  onWindowClick?: (id: string) => void;
}

export function Taskbar({ openWindows, onStartClick, onWindowClick }: TaskbarProps) {
  const [time, setTime] = useState(new Date());
  const [volume, setVolume] = useState(50);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[40px] bg-gradient-to-b from-[#245EDC] to-[#1941A5] flex items-center px-1 z-50 shadow-[0_-1px_2px_rgba(0,0,0,0.3),0_1px_0_rgba(90,143,247,0.5)_inset]">
      {/* Start Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onStartClick();
        }}
        className="h-[32px] px-2 sm:px-4 mr-1 sm:mr-2 bg-gradient-to-b from-[#5DBB5C] to-[#3F8F3E] hover:from-[#6DD56C] hover:to-[#4F9F4E] rounded-md shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.3),inset_1px_1px_2px_rgba(123,211,114,0.8),0_2px_3px_rgba(0,0,0,0.4)] hover:shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.4),inset_1px_1px_2px_rgba(123,211,114,0.9),0_2px_3px_rgba(0,0,0,0.5)] flex items-center gap-1 sm:gap-2 transition-all"
      >
        <img src={windowsLogo} alt="Windows" width="20" height="20" className="drop-shadow-md flex-shrink-0" />
        <span className="text-white text-sm sm:text-base italic drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] whitespace-nowrap" style={{ fontFamily: 'Trebuchet MS, sans-serif', fontWeight: '600' }}>start</span>
      </button>

      {/* Quick Launch Divider */}
      <div className="h-[32px] w-[2px] bg-gradient-to-b from-[#1941A5] via-[#0831D9] to-[#1941A5] mx-1 shadow-[1px_0_1px_rgba(90,143,247,0.4)]"></div>

      {/* Quick Launch */}
      <div className="flex items-center gap-1.5 mr-2 pr-2">
        {/* Internet Explorer */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <img src={ieLogo} alt="Internet Explorer" width="30" height="30" />
        </button>
        
        {/* Figma */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <img src={figmaLogo} alt="Figma" width="14" height="14" />
        </button>

        {/* Adobe Illustrator */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="illustrator" size={28} />
        </button>

        {/* Adobe Photoshop */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="photoshop" size={28} />
        </button>

        {/* Adobe XD */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="xd" size={28} />
        </button>

        {/* Adobe After Effects */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="aftereffects" size={28} />
        </button>

        {/* Sketch */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="sketch" size={28} />
        </button>

        {/* Adobe InDesign */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="indesign" size={28} />
        </button>

        {/* Adobe Premiere Pro */}
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all">
          <AppIcon type="premiere" size={28} />
        </button>
      </div>

      {/* Window Buttons Divider */}
      <div className="h-[32px] w-[2px] bg-gradient-to-b from-[#1941A5] via-[#0831D9] to-[#1941A5] mx-1 shadow-[1px_0_1px_rgba(90,143,247,0.4)]"></div>

      {/* Open Windows */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto">
        {openWindows.map((window) => {
          const getWindowIcon = () => {
            if (window.type === 'recyclebin') {
              return <img src={recycleBinIcon} alt="" width="16" height="16" />;
            }
            // For folder windows (projects, about, skills, contact)
            return (
              <div className="scale-[0.35] origin-left -ml-1 mr-1">
                <FolderIcon />
              </div>
            );
          };

          return (
            <button
              key={window.id}
              onClick={() => onWindowClick?.(window.id)}
              className={`h-[28px] px-2 ${
                window.isMinimized 
                  ? 'bg-gradient-to-b from-[#2D85EF] to-[#0F42B0]' 
                  : 'bg-gradient-to-b from-[#3D95FF] to-[#1F52C0]'
              } hover:from-[#4DA5FF] hover:to-[#2F62D0] active:from-[#2D85EF] active:to-[#0F42B0] shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.3),inset_1px_1px_2px_rgba(255,255,255,0.4)] rounded text-white text-sm flex items-center gap-0 transition-all`}
            >
              {getWindowIcon()}
              {window.title}
            </button>
          );
        })}
      </div>

      {/* System Tray */}
      <div className="h-full flex items-center px-2 ml-2">
        <div className="h-[32px] w-[2px] bg-gradient-to-b from-[#1941A5] via-[#0831D9] to-[#1941A5] mr-2 shadow-[1px_0_1px_rgba(90,143,247,0.4)]"></div>
        
        {/* Volume Icon */}
        <div className="relative flex items-center">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowVolumeSlider(!showVolumeSlider);
            }}
            className="w-5 h-5 mr-3 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
              <path d="M8 3L5 6H2v4h3l3 3V3z" fill="white"/>
              {!isMuted && volume > 0 && <path d="M11 6c.5.5 1 1.5 1 2s-.5 1.5-1 2" stroke="white" strokeWidth="1.2" fill="none"/>}
              {(isMuted || volume === 0) && <line x1="11" y1="6" x2="13" y2="10" stroke="white" strokeWidth="1.5"/>}
            </svg>
          </button>
          
          {/* Volume Slider Popup */}
          {showVolumeSlider && (
            <div 
              className="absolute bottom-full mb-2 -left-6 bg-[#D4D0C8] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] shadow-lg p-3 w-[90px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center">
                <div className="text-xs text-black mb-2">Volume</div>
                <div className="relative h-20 w-6 flex items-center justify-center mb-3">
                  {/* Vertical slider track background */}
                  <div className="absolute w-full h-full bg-[#C0C0C0] border-l-2 border-t-2 border-[#808080] border-r-2 border-b-2 border-white shadow-inner"></div>
                  
                  {/* Slider thumb */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="absolute appearance-none bg-transparent cursor-pointer h-full w-full z-10"
                    orient="vertical"
                    style={{
                      writingMode: 'bt-lr',
                      WebkitAppearance: 'slider-vertical',
                    }}
                  />
                  
                  {/* Thumb visualization */}
                  <div 
                    className="absolute w-full h-[6px] bg-[#D4D0C8] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-[#808080] shadow-md pointer-events-none z-20"
                    style={{
                      bottom: `calc(${volume}% - 3px)`,
                    }}
                  ></div>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isMuted}
                    onChange={(e) => setIsMuted(e.target.checked)}
                    className="w-3 h-3"
                  />
                  <span className="text-xs text-black">Mute</span>
                </label>
              </div>
            </div>
          )}
        </div>
        
        {/* Clock */}
        <div className="text-white text-sm px-2 py-1 hover:bg-[rgba(255,255,255,0.15)] active:bg-[rgba(0,0,0,0.1)] rounded transition-all cursor-default" style={{ fontFamily: 'Tahoma, sans-serif' }}>
          {formatTime(time)}
        </div>
      </div>
    </div>
  );
}
