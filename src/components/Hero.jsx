import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Frontend Developer | Computer Science Engineering Student';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4 py-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="max-w-4xl mx-auto text-center animate-fade-in relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4 animate-slide-up">
            <span className="inline-block hover:scale-110 transition-transform duration-300">Y</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">a</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">s</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">h</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300 mx-2"> </span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">K</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">h</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">u</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">d</span>
            <span className="inline-block hover:scale-110 transition-transform duration-300">e</span>
          </h1>
          <p className="text-2xl md:text-3xl text-indigo-600 dark:text-indigo-400 font-semibold mb-6 min-h-[2.5rem]">
            {displayText}<span className="animate-pulse">|</span>
          </p>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Motivated Computer Science and Engineering student seeking an entry-level position to apply skills in programming, 
            web development, and databases for real-world applications while contributing to innovative projects.
          </p>
        </div>

        {/* Contact Information */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <a href="mailto:khudeyash1708@gmail.com" className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all text-gray-700 dark:text-gray-300">
            <Mail size={18} className="text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium">khudeyash1708@gmail.com</span>
          </a>
          <a href="tel:8956812021" className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all text-gray-700 dark:text-gray-300">
            <Phone size={18} className="text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium">8956812021</span>
          </a>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-md text-gray-700 dark:text-gray-300">
            <MapPin size={18} className="text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium">Kolhapur, Maharashtra</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4">
          <a
            href="https://linkedin.com/in/yash-khude-4610a7318"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 border border-blue-400/20 backdrop-blur-sm"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={22} />
            <span className="font-bold text-lg">LinkedIn</span>
          </a>
          <a
            href="https://github.com/yk1708"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl shadow-xl hover:shadow-2xl hover:shadow-gray-500/50 transition-all duration-300 border border-gray-600/20 backdrop-blur-sm"
            aria-label="GitHub Profile"
          >
            <Github size={22} />
            <span className="font-bold text-lg">GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
