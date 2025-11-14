import figmaLogo from 'figma:asset/c5c5e2a4524376d012dbc708270786b0fd81f532.png';
import sketchLogo from 'figma:asset/cdadd9128d7fe4a2bb6924e8028732f803a949fa.png';

interface AppIconProps {
  type: 'figma' | 'illustrator' | 'photoshop' | 'xd' | 'aftereffects' | 'sketch' | 'indesign' | 'premiere';
  size?: number;
}

export function AppIcon({ type, size = 48 }: AppIconProps) {
  // Adobe app icon component
  const AdobeIcon = ({ letters, color }: { letters: string; color: string }) => {
    const borderWidth = size <= 28 ? 1 : 2;
    const fontSize = size <= 28 ? size * 0.55 : size * 0.55;
    const fontWeight = size <= 28 ? 500 : 600;
    return (
      <div 
        className="flex items-center justify-center rounded-md"
        style={{
          width: size,
          height: size,
          backgroundColor: '#1F0F00',
          border: `${borderWidth}px solid ${color}`,
        }}
      >
        <span 
          className="select-none"
          style={{ 
            fontSize: fontSize,
            fontFamily: 'Arial Narrow, Arial, sans-serif',
            fontWeight: fontWeight,
            fontStretch: 'condensed',
            letterSpacing: '0.04em',
            color: color,
            lineHeight: '1',
          }}
        >
          {letters}
        </span>
      </div>
    );
  };

  const icons = {
    figma: (
      <div style={{ width: size, height: size }} className="flex items-center justify-center">
        <img 
          src={figmaLogo} 
          alt="Figma" 
          style={{ width: size, height: size, objectFit: 'contain' }}
          className="pointer-events-none"
        />
      </div>
    ),
    illustrator: <AdobeIcon letters="Ai" color="#FF9A00" />,
    photoshop: <AdobeIcon letters="Ps" color="#31A8FF" />,
    xd: <AdobeIcon letters="Xd" color="#FF61F6" />,
    aftereffects: <AdobeIcon letters="Ae" color="#9999FF" />,
    sketch: (
      <div style={{ width: size, height: size }} className="flex items-center justify-center">
        <img 
          src={sketchLogo} 
          alt="Sketch" 
          style={{ width: size, height: size, objectFit: 'contain' }}
          className="pointer-events-none"
        />
      </div>
    ),
    indesign: <AdobeIcon letters="Id" color="#FF3366" />,
    premiere: <AdobeIcon letters="Pr" color="#9999FF" />,
  };

  return icons[type];
}
