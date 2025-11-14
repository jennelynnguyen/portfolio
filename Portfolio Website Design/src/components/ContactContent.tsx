import { Mail, Linkedin, Globe, MapPin } from 'lucide-react';

export function ContactContent() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="mb-2 text-gray-800">Get In Touch</h2>
        <p className="text-gray-600">Let's create something amazing together</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <a 
          href="mailto:your.email@example.com"
          className="flex items-center gap-3 p-3 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] hover:bg-[#F5F2EA] transition-colors"
        >
          <div className="w-10 h-10 bg-[#0058E4] flex items-center justify-center">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-gray-600">Email</div>
            <div className="text-sm text-gray-800">your.email@example.com</div>
          </div>
        </a>

        <a 
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] hover:bg-[#F5F2EA] transition-colors"
        >
          <div className="w-10 h-10 bg-[#0077B5] flex items-center justify-center">
            <Linkedin className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-gray-600">LinkedIn</div>
            <div className="text-sm text-gray-800">/in/yourprofile</div>
          </div>
        </a>

        <a 
          href="https://dribbble.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] hover:bg-[#F5F2EA] transition-colors"
        >
          <div className="w-10 h-10 bg-[#EA4C89] flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-gray-600">Dribbble</div>
            <div className="text-sm text-gray-800">@yourhandle</div>
          </div>
        </a>

        <a 
          href="https://behance.net"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] hover:bg-[#F5F2EA] transition-colors"
        >
          <div className="w-10 h-10 bg-[#1769FF] flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-gray-600">Behance</div>
            <div className="text-sm text-gray-800">@yourportfolio</div>
          </div>
        </a>
      </div>

      <div className="bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-5 mb-4">
        <h3 className="mb-4 text-gray-800 pb-2 border-b-2 border-[#808080]">Send a Message</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Name</label>
            <input 
              type="text"
              className="w-full px-2 py-1.5 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white text-sm focus:outline-none focus:border-[#0058E4]"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input 
              type="email"
              className="w-full px-2 py-1.5 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white text-sm focus:outline-none focus:border-[#0058E4]"
              placeholder="your.email@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Message</label>
            <textarea 
              rows={4}
              className="w-full px-2 py-1.5 bg-white border-t-2 border-l-2 border-[#808080] border-r-2 border-b-2 border-white text-sm resize-none focus:outline-none focus:border-[#0058E4]"
              placeholder="Tell me about your project..."
            />
          </div>
          <button 
            type="submit"
            className="px-6 py-2 bg-[#0058E4] hover:bg-[#0046B8] text-white border-t-2 border-l-2 border-[#6699FF] border-r-2 border-b-2 border-r-[#003399] border-b-[#003399] active:border-t-2 active:border-l-2 active:border-[#003399] active:border-r-2 active:border-b-2 active:border-[#6699FF] text-sm transition-all"
          >
            Send Message
          </button>
        </form>
      </div>

      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 bg-[#F0EDE5] border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-[#808080] border-b-[#808080] p-3">
        <MapPin className="w-4 h-4" />
        <span>Based in Your City, Country</span>
      </div>
    </div>
  );
}
