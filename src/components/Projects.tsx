/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { FolderGit2, Star } from 'lucide-react';

const ProjectCard = ({ project }: { project: any }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * 10, y: (x - 0.5) * -10 });
  };
  
  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };
  
  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-7 shadow-xl hover:shadow-2xl transition-all duration-300 border border-indigo-100 dark:border-gray-600 backdrop-blur-sm overflow-hidden"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-4px)`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl -z-10 group-hover:scale-150 transition-transform duration-500"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
              <FolderGit2 className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {project.title}
            </h3>
          </div>
          <Star className="text-yellow-500 fill-yellow-500 group-hover:animate-spin" size={20} />
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          {project.description}
        </p>
        
        <div className="mb-5">
          <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></span>
            Key Features
          </h4>
          <ul className="space-y-2.5">
            {project.features.map((feature: string, idx: number) => (
              <li key={idx} className="text-gray-700 dark:text-gray-300 text-sm flex items-start gap-3">
                <span className="text-indigo-600 dark:text-indigo-400 mt-1 text-lg">✓</span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string, idx: number) => (
            <span
              key={idx}
              className="px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs rounded-full font-semibold shadow-md hover:shadow-lg transition-shadow"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Doctor Consultation Platform",
      description: "A comprehensive healthcare platform enabling patients to book appointments and consult with doctors virtually.",
      features: [
        "Online appointment booking and virtual consultations",
        "Secure login and role-based access",
        "Database integration for patient records and consultation history",
      ],
      tags: ["ReactJS", "Node.js", "MongoDB", "Authentication"],
    },
    {
      title: "Service Demand Application",
      description: "A user-friendly platform for discovering and booking various services with optimized performance.",
      features: [
        "Responsive UI for service discovery",
        "Online booking system",
        "Frontend optimization for speed and device compatibility",
      ],
      tags: ["ReactJS", "Express.js", "SQL", "Responsive Design"],
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
