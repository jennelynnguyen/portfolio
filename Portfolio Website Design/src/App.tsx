import { useState } from 'react';
import { DesktopIcon } from './components/DesktopIcon';
import { Window } from './components/Window';
import { Taskbar } from './components/Taskbar';
import { FolderIcon } from './components/FolderIcon';
import { AppIcon } from './components/AppIcon';
import { ProjectsContent, type Project } from './components/ProjectsContent';
import { ProjectDetail } from './components/ProjectDetail';
import { AboutContent } from './components/AboutContent';
import { SkillsContent } from './components/SkillsContent';
import { ContactContent } from './components/ContactContent';
import { RecycleBinContent } from './components/RecycleBinContent';
import blissBackground from 'figma:asset/e9b64fe9550c6d4d1ed04d15404faf19d88ad202.png';
import recycleBinIcon from 'figma:asset/9754a8931bf0debabf263a43bf97bbff9dd8bde9.png';
import windowsLogo from 'figma:asset/19c58f1dc0d6b9df5c8e9d8124da118062d486cf.png';
import { User, Power } from 'lucide-react';

type WindowType = 'projects' | 'about' | 'skills' | 'contact' | 'recyclebin';

interface OpenWindow {
  id: string;
  type: WindowType;
  title: string;
  isMinimized: boolean;
  selectedProject?: Project | null;
}

export default function App() {
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(50);

  const openWindow = (type: WindowType) => {
    // Check if window of this type already exists
    const existingWindow = windows.find(w => w.type === type);
    if (existingWindow) {
      // If it exists and is minimized, restore it
      if (existingWindow.isMinimized) {
        setWindows(windows.map(w => 
          w.id === existingWindow.id 
            ? { ...w, isMinimized: false }
            : w
        ));
      }
      return;
    }

    // Create new window
    const titles: Record<WindowType, string> = {
      projects: 'My Projects',
      about: 'About Me',
      skills: 'Skills',
      contact: 'Contact',
      recyclebin: 'Recycle Bin'
    };

    const newWindow: OpenWindow = {
      id: `${type}-${Date.now()}`,
      type,
      title: titles[type],
      isMinimized: false,
      selectedProject: null
    };

    setWindows([...windows, newWindow]);
    setNextZIndex(nextZIndex + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  };

  const handleWindowClick = (id: string) => {
    const window = windows.find(w => w.id === id);
    if (window?.isMinimized) {
      setWindows(windows.map(w => 
        w.id === id ? { ...w, isMinimized: false } : w
      ));
    }
  };

  const handleProjectClick = (windowId: string, project: Project) => {
    setWindows(windows.map(w => 
      w.id === windowId 
        ? { ...w, selectedProject: project, title: project.title }
        : w
    ));
  };

  const handleBackToProjects = (windowId: string) => {
    setWindows(windows.map(w => 
      w.id === windowId 
        ? { ...w, selectedProject: null, title: 'My Projects' }
        : w
    ));
  };

  const getWindowContent = (window: OpenWindow) => {
    switch (window.type) {
      case 'projects':
        return window.selectedProject ? (
          <ProjectDetail 
            project={window.selectedProject} 
            onBack={() => handleBackToProjects(window.id)} 
          />
        ) : (
          <ProjectsContent onProjectClick={(project) => handleProjectClick(window.id, project)} />
        );
      case 'about':
        return <AboutContent />;
      case 'skills':
        return <SkillsContent />;
      case 'contact':
        return <ContactContent />;
      case 'recyclebin':
        return <RecycleBinContent />;
    }
  };

  const taskbarWindows = windows.map(w => ({
    id: w.id,
    title: w.title,
    isMinimized: w.isMinimized,
    type: w.type
  }));

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-cover bg-center relative"
      style={{ backgroundImage: `url(${blissBackground})` }}
      onClick={() => setStartMenuOpen(false)}
    >
      {/* Desktop Icons - Left Side (Folders) */}
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        <DesktopIcon
          icon={<FolderIcon />}
          label="My Projects"
          onDoubleClick={() => openWindow('projects')}
        />
        <DesktopIcon
          icon={<FolderIcon />}
          label="About Me"
          onDoubleClick={() => openWindow('about')}
        />
        <DesktopIcon
          icon={<FolderIcon />}
          label="Skills"
          onDoubleClick={() => openWindow('skills')}
        />
        <DesktopIcon
          icon={<FolderIcon />}
          label="Contact"
          onDoubleClick={() => openWindow('contact')}
        />
      </div>

      {/* Recycle Bin - Bottom Right */}
      <div className="absolute bottom-14 right-4 flex flex-col gap-2">
        <DesktopIcon
          icon={
            <img 
              src={recycleBinIcon} 
              alt="Recycle Bin" 
              width="48" 
              height="48"
              className="pointer-events-none"
            />
          }
          label="Recycle Bin"
          onDoubleClick={() => openWindow('recyclebin')}
        />
      </div>

      {/* Desktop Icons - Right Side First Column (Design Applications) */}
      <div className="absolute top-4 right-[104px] flex flex-col gap-2">
        <DesktopIcon
          icon={<AppIcon type="figma" />}
          label="Figma"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="illustrator" />}
          label="Adobe Illustrator"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="photoshop" />}
          label="Adobe Photoshop"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="xd" />}
          label="Adobe XD"
          onDoubleClick={() => {}}
        />
      </div>

      {/* Desktop Icons - Right Side Second Column */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <DesktopIcon
          icon={<AppIcon type="aftereffects" />}
          label="Adobe After Effects"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="sketch" />}
          label="Sketch"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="indesign" />}
          label="Adobe InDesign"
          onDoubleClick={() => {}}
        />
        <DesktopIcon
          icon={<AppIcon type="premiere" />}
          label="Adobe Premiere Pro"
          onDoubleClick={() => {}}
        />
      </div>

      {/* Open Windows */}
      {windows.map((window, index) => !window.isMinimized && (
        <Window
          key={window.id}
          id={window.id}
          title={window.title}
          onClose={() => closeWindow(window.id)}
          onMinimize={() => minimizeWindow(window.id)}
          width="900px"
          height="700px"
          zIndex={50 + index}
        >
          {getWindowContent(window)}
        </Window>
      ))}

      {/* Start Menu */}
      {startMenuOpen && (
        <div 
          className="fixed bottom-10 left-0 w-[340px] border-t-[3px] border-l-[3px] border-[#245EDC] border-r-[3px] border-b-[3px] border-r-[#0C359C] border-b-[#0C359C] rounded-tr-lg shadow-2xl z-50 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-[450px]">
            {/* Top Section - User */}
            <div className="bg-gradient-to-b from-[#4A8BE0] to-[#2E6ED9] px-4 py-3 flex items-center gap-3 border-b-2 border-white">
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center shadow-md">
                <User className="w-8 h-8 text-[#2E6ED9]" />
              </div>
              <span className="text-white" style={{ fontFamily: 'Tahoma, sans-serif', fontWeight: '600' }}>Guest</span>
            </div>

            {/* Pinned Items */}
            <div className="flex-1 bg-white p-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openWindow('about');
                    setStartMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-[#316AC5] hover:text-white rounded-sm text-left group"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <div className="scale-50">
                      <FolderIcon />
                    </div>
                  </div>
                  <span className="text-sm">About Me</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openWindow('projects');
                    setStartMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-[#316AC5] hover:text-white rounded-sm text-left group"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <div className="scale-50">
                      <FolderIcon />
                    </div>
                  </div>
                  <span className="text-sm">My Projects</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openWindow('skills');
                    setStartMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-[#316AC5] hover:text-white rounded-sm text-left group"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <div className="scale-50">
                      <FolderIcon />
                    </div>
                  </div>
                  <span className="text-sm">Skills</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openWindow('contact');
                    setStartMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-[#316AC5] hover:text-white rounded-sm text-left group"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <div className="scale-50">
                      <FolderIcon />
                    </div>
                  </div>
                  <span className="text-sm">Contact</span>
                </button>
                
                <div className="h-px bg-gray-300 my-2 mx-2"></div>
                
                <div className="text-xs text-gray-600 px-2 py-1 bg-[#D3E5FA] rounded-sm mb-1">All Programs</div>
              </div>

            {/* Bottom Section */}
            <div className="bg-[#4A8BE0] p-2 flex items-center gap-2 border-t-2 border-white">
              <button 
                className="flex items-center gap-3 px-4 py-2 hover:bg-[#3576CC] rounded-sm text-white flex-1"
                onClick={(e) => e.stopPropagation()}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#FF6B6B" stroke="#CC0000" strokeWidth="1.5"/>
                  <rect x="10.5" y="6" width="3" height="6" rx="0.5" fill="white"/>
                  <path d="M9 14 L12 17 L15 14" fill="white"/>
                </svg>
                <span style={{ fontFamily: 'Tahoma, sans-serif', fontSize: '13px' }}>Turn Off Computer</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <Taskbar 
        openWindows={taskbarWindows}
        onStartClick={() => setStartMenuOpen(!startMenuOpen)}
        onWindowClick={handleWindowClick}
      />
    </div>
  );
}
