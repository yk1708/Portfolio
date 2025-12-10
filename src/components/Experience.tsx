import { useRef } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  
  const workDescription = [
    "Worked on the Karyah project (task and project management web application)",
    "Developed responsive user interfaces using ReactJS",
    "Fixed UI bugs and optimized frontend performance",
    "Implemented role-based dashboards for admins and users",
    "Collaborated with backend developers for API integration",
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
        </div>
        <div 
          ref={ref}
          className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700 relative overflow-hidden group border border-indigo-100 dark:border-gray-700 backdrop-blur-sm ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl -z-10 group-hover:scale-125 transition-transform duration-700"></div>
          <div className="relative z-10">
          <div className="flex items-start gap-5 mb-6">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-4 rounded-xl shadow-lg group-hover:rotate-6 transition-transform duration-300">
              <Briefcase className="text-white" size={30} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Frontend Developer Intern
                </h3>
                <span className="px-5 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-bold shadow-lg">
                  • Present
                </span>
              </div>
              <p className="text-xl text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                TECHTECH Private Limited, Pune
              </p>
            </div>
          </div>
          
          <div className="mt-7">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></span>
              Key Responsibilities
            </h4>
            <ul className="space-y-3.5">
              {workDescription.map((item, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                  }`}
                  style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                >
                  <CheckCircle2 className="text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={22} />
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
