
import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-dark-dark py-12 relative">
      <div className="absolute right-8 bottom-20">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 bg-purple rounded-full flex items-center justify-center shadow-lg hover:bg-purple-light transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} className="text-white" />
        </button>
      </div>

      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Portfolio</h2>
            <p className="text-gray-400 max-w-md">
              Machine Learning Engineer & Full Stack Developer specializing in AI solutions
              and intelligent applications.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark-light flex items-center justify-center hover:bg-purple/20 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} className="text-white" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark-light flex items-center justify-center hover:bg-purple/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="text-white" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark-light flex items-center justify-center hover:bg-purple/20 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} className="text-white" />
            </a>
            <a
              href="mailto:example@domain.com"
              className="w-10 h-10 rounded-full bg-dark-light flex items-center justify-center hover:bg-purple/20 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} className="text-white" />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
