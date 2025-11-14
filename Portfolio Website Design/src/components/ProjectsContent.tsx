export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tools: string[];
}

interface ProjectsContentProps {
  onProjectClick?: (project: Project) => void;
}

export function ProjectsContent({ onProjectClick }: ProjectsContentProps) {
  const projects: Project[] = [
    {
      title: "E-Commerce Mobile App",
      category: "UI/UX Design",
      description: "Modern mobile shopping experience with intuitive navigation and smooth checkout flow.",
      image: "https://images.unsplash.com/photo-1629494893504-d41e26a02631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMGRlc2lnbiUyMG1vY2t1cHxlbnwxfHx8fDE3NjMwMzQ2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tools: ["Figma", "Adobe XD", "Principle"]
    },
    {
      title: "Brand Identity System",
      category: "Graphic Design",
      description: "Complete visual identity including logo, color palette, typography, and brand guidelines.",
      image: "https://images.unsplash.com/photo-1762787863004-767d5d7eac07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGlkZW50aXR5fGVufDF8fHx8MTc2MzA2MDI0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      tools: ["Illustrator", "Photoshop"]
    },
    {
      title: "SaaS Dashboard",
      category: "UI Design",
      description: "Analytics dashboard with data visualization and responsive layout for B2B software.",
      image: "https://images.unsplash.com/photo-1678690832311-bb6e361989ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2MzAyOTMyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      tools: ["Figma", "Sketch"]
    },
    {
      title: "Event Poster Series",
      category: "Graphic Design",
      description: "Creative poster designs for music festival with bold typography and vibrant colors.",
      image: "https://images.unsplash.com/photo-1654865433650-23e71f161b64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcG9zdGVyfGVufDF8fHx8MTc2MzA4NTE0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      tools: ["Illustrator", "Photoshop", "InDesign"]
    }
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="bg-[#F0EDE5] border-t-2 border-l-2 border-r-2 border-b-2 border-t-white border-l-white border-r-[#808080] border-b-[#808080] overflow-hidden cursor-pointer hover:bg-[#F5F2EA] transition-colors"
            onClick={() => onProjectClick?.(project)}
          >
            <div className="aspect-video overflow-hidden bg-white border-b-2 border-[#808080]">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs px-2 py-0.5 bg-white border border-[#808080] text-gray-700">
                  {project.category}
                </span>
              </div>
              <h3 className="mb-2 text-gray-800">{project.title}</h3>
              <p className="text-xs text-gray-600 mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-1">
                {project.tools.map((tool, i) => (
                  <span key={i} className="text-xs px-2 py-0.5 bg-white border border-[#808080] text-gray-700">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
