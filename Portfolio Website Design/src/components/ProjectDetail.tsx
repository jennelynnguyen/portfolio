import { ArrowLeft } from 'lucide-react';

interface ProjectDetailProps {
  project: {
    title: string;
    description: string;
    image: string;
  };
  onBack: () => void;
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  return (
    <div className="p-6 h-full overflow-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6 px-4 py-2 bg-[#F0EDE5] hover:bg-[#F5F2EA] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] active:border-t-2 active:border-l-2 active:border-[#808080] active:border-r-2 active:border-b-2 active:border-white transition-all text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Projects</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <h1 className="mb-6 text-gray-800">{project.title}</h1>
        
        <div className="mb-6 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-2">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full border-2 border-white"
          />
        </div>

        <div className="space-y-4">
          <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
            <h2 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">About This Project</h2>
            <p className="text-sm text-gray-700">{project.description}</p>
          </div>
          
          <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
            <h2 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">Project Details</h2>
            <p className="text-sm text-gray-600 italic">
              Add your project details, case study, design process, and more here...
            </p>
          </div>

          <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
            <h2 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">Technologies Used</h2>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white border border-[#808080] text-sm text-gray-800">Figma</span>
              <span className="px-3 py-1 bg-white border border-[#808080] text-sm text-gray-800">Photoshop</span>
              <span className="px-3 py-1 bg-white border border-[#808080] text-sm text-gray-800">Illustrator</span>
            </div>
          </div>

          <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
            <h2 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">Gallery</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white aspect-video flex items-center justify-center text-gray-500 text-sm">
                Image 1
              </div>
              <div className="bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white aspect-video flex items-center justify-center text-gray-500 text-sm">
                Image 2
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
