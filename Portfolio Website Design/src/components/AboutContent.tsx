export function AboutContent() {
  const handleDownloadResume = () => {
    // Create a simple PDF-like content (you would replace this with your actual resume PDF)
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Place your resume.pdf in the public folder
    link.download = 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-6 text-center">
        <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#0058E4] to-[#3A96F7] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#0040A0] border-b-[#0040A0] flex items-center justify-center text-white">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <h2 className="mb-2 text-gray-800">About Me</h2>
        <p className="text-gray-600">UI/UX Designer & Visual Artist</p>
      </div>

      <div className="space-y-4 text-gray-700">
        <p className="text-sm">
          Hi! I'm a passionate UI/UX designer with a keen eye for detail and a love for creating 
          intuitive, beautiful digital experiences. With several years of experience in the field, 
          I've worked on everything from mobile apps to complete brand identities.
        </p>

        <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
          <h3 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">What I Do</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start">
              <span className="mr-2 text-gray-600">•</span>
              <span>User Interface Design - Creating pixel-perfect, modern interfaces</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-gray-600">•</span>
              <span>User Experience Design - Crafting seamless user journeys</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-gray-600">•</span>
              <span>Graphic Design - Brand identities, posters, and marketing materials</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 text-gray-600">•</span>
              <span>Prototyping - Interactive mockups and design systems</span>
            </li>
          </ul>
        </div>

        <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
          <h3 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">My Approach</h3>
          <p className="text-sm">
            I believe great design is a balance of aesthetics and functionality. Every project 
            starts with understanding the user's needs, followed by research, iteration, and 
            careful attention to detail. I'm always learning and staying up-to-date with the 
            latest design trends and best practices.
          </p>
        </div>

        <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-4">
          <h3 className="mb-3 text-gray-800 pb-2 border-b-2 border-[#808080]">Let's Collaborate</h3>
          <p className="text-sm mb-4">
            I'm always excited to work on new projects and collaborate with creative teams. 
            Whether you need a complete design system or help with a specific project, 
            I'd love to hear from you!
          </p>
          <div className="flex gap-3">
            <button 
              onClick={handleDownloadResume}
              className="px-4 py-1.5 bg-[#0058E4] hover:bg-[#0046B8] text-white border-t-2 border-l-2 border-[#6699FF] border-r-2 border-b-2 border-r-[#003399] border-b-[#003399] active:border-t-2 active:border-l-2 active:border-[#003399] active:border-r-2 active:border-b-2 active:border-[#6699FF] text-sm transition-all"
            >
              Download Resume
            </button>
            <button className="px-4 py-1.5 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] hover:bg-[#F5F2EA] active:border-t-2 active:border-l-2 active:border-[#808080] active:border-r-2 active:border-b-2 active:border-white text-sm transition-all">
              View LinkedIn
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
