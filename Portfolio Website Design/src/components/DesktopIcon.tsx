import { useState } from 'react';

interface DesktopIconProps {
  icon: React.ReactNode;
  label: string;
  onDoubleClick: () => void;
}

export function DesktopIcon({ icon, label, onDoubleClick }: DesktopIconProps) {
  const [isSelected, setIsSelected] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState<NodeJS.Timeout | null>(null);

  const handleClick = () => {
    setIsSelected(true);
    setClickCount(prev => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 1) {
        onDoubleClick();
        setIsSelected(false); // Remove highlight after opening
      }
      setClickCount(0);
    }, 300);

    setClickTimer(timer);
  };

  return (
    <div
      onClick={handleClick}
      onBlur={() => setIsSelected(false)}
      className={`
        flex flex-col items-center justify-start w-20 p-2 cursor-pointer
        ${isSelected ? 'bg-blue-500/30 border border-blue-600/50 border-dotted' : ''}
      `}
    >
      <div className="w-12 h-12 mb-1 flex items-center justify-center">
        {icon}
      </div>
      <div 
        className={`
          text-xs text-center px-1 py-0.5 max-w-full break-words
          ${isSelected ? 'bg-blue-600 text-white' : 'text-white'}
        `}
        style={{ 
          textShadow: isSelected ? 'none' : '1px 1px 2px rgba(0,0,0,0.8)',
          lineHeight: '1.2'
        }}
      >
        {label}
      </div>
    </div>
  );
}
