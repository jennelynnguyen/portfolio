export function SkillsContent() {
  const skillCategories = [
    {
      category: "Design Tools",
      skills: [
        { name: "Figma", level: 95 },
        { name: "Adobe XD", level: 90 },
        { name: "Sketch", level: 85 },
        { name: "Adobe Illustrator", level: 90 },
        { name: "Adobe Photoshop", level: 88 },
        { name: "Adobe InDesign", level: 80 }
      ]
    },
    {
      category: "Skills",
      skills: [
        { name: "User Interface Design", level: 95 },
        { name: "User Experience Design", level: 92 },
        { name: "Prototyping", level: 90 },
        { name: "Wireframing", level: 93 },
        { name: "Design Systems", level: 88 },
        { name: "Visual Design", level: 94 }
      ]
    },
    {
      category: "Additional",
      skills: [
        { name: "Typography", level: 90 },
        { name: "Color Theory", level: 92 },
        { name: "Brand Identity", level: 85 },
        { name: "Motion Design", level: 75 },
        { name: "HTML/CSS", level: 80 },
        { name: "Responsive Design", level: 90 }
      ]
    }
  ];

  return (
    <div className="p-8">
      <div className="mb-6 text-center">
        <h2 className="mb-2 text-gray-800">Skills & Expertise</h2>
        <p className="text-gray-600">Tools and capabilities I bring to every project</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
            <h3 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">
              {category.category}
            </h3>
            <div className="space-y-3">
              {category.skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-gray-700">{skill.name}</span>
                  </div>
                  <div className="h-2 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#0058E4] to-[#3A96F7] transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-5">
        <h3 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">Education & Certifications</h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-start">
            <span className="mr-2 text-gray-600">•</span>
            <div>
              <div>Bachelor of Fine Arts in Graphic Design</div>
              <div className="text-xs text-gray-500">University Name, 2018-2022</div>
            </div>
          </div>
          <div className="flex items-start">
            <span className="mr-2 text-gray-600">•</span>
            <div>
              <div>Google UX Design Professional Certificate</div>
              <div className="text-xs text-gray-500">Coursera, 2022</div>
            </div>
          </div>
          <div className="flex items-start">
            <span className="mr-2 text-gray-600">•</span>
            <div>
              <div>Adobe Certified Professional</div>
              <div className="text-xs text-gray-500">Adobe, 2021</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
