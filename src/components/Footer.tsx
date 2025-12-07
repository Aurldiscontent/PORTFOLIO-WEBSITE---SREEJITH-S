import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] py-12">
      {/* Scroll to Top Button */}
      <div className="absolute right-8 bottom-20">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 bg-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg hover:bg-[#A78BFA] transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} className="text-white" />
        </button>
      </div>

      {/* Main Content */}
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Branding */}
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Portfolio</h2>
            <p className="text-gray-300 max-w-md">
              Machine Learning Engineer & Data Science Engineer specializing in AI solutions
              and intelligent applications.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#302b63] flex items-center justify-center hover:bg-[#8B5CF6]/20 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} className="text-gray-200 hover:text-white" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#302b63] flex items-center justify-center hover:bg-[#8B5CF6]/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="text-gray-200 hover:text-white" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#302b63] flex items-center justify-center hover:bg-[#8B5CF6]/20 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} className="text-gray-200 hover:text-white" />
            </a>
            <a
              href="mailto:sreejithsunitha2004@gmail.com"
              className="w-10 h-10 rounded-full bg-[#302b63] flex items-center justify-center hover:bg-[#8B5CF6]/20 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} className="text-gray-200 hover:text-white" />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
