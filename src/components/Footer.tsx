import { Mail, Phone, MapPin, Linkedin, Github, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 animate-shimmer"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div className="transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Yash Khude
            </h3>
            <p className="text-gray-400">
              Frontend Developer passionate about creating beautiful and functional web applications.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <a href="mailto:khudeyash1708@gmail.com" className="flex items-center gap-2 hover:text-indigo-400 transition-colors">
                <Mail size={18} />
                <span>khudeyash1708@gmail.com</span>
              </a>
              <a href="tel:8956812021" className="flex items-center gap-2 hover:text-indigo-400 transition-colors">
                <Phone size={18} />
                <span>8956812021</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>Kolhapur, Maharashtra</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/yash-khude-4610a7318"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/yk1708"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <Heart size={18} className="text-red-500 animate-pulse" /> by Yash Khude © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

