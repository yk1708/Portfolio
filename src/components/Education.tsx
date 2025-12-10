/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const EducationCard = ({ edu, index }: { edu: any; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-700 border border-indigo-100 dark:border-gray-600 backdrop-blur-sm ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-4 rounded-xl shadow-lg">
          <GraduationCap className="text-white" size={28} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {edu.institution}
          </h3>
          <p className="text-lg text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
            {edu.degree}
          </p>
          <div className="flex flex-wrap gap-4 text-gray-700 dark:text-gray-300">
            <span className="font-medium">{edu.duration}</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{edu.grade}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Education = () => {
  const education = [
    {
      institution: "Tatyasaheb Kore Institute of Engineering and Technology, Warananagar",
      degree: "B.Tech in Computer Science and Engineering",
      duration: "2021 – 2025",
      grade: "CGPA: 7.15",
    },
    {
      institution: "Nehru Vidyamandir Jr. College, Kotoli",
      degree: "HSC",
      duration: "2019 – 2021",
      grade: "Percentage: 77.50%",
    },
    {
      institution: "Aanandibai Balwantrao Sarnobat Highschool, Porle",
      degree: "SSC",
      duration: "2019",
      grade: "Percentage: 76.40%",
    },
  ];

  return (
    <section id="education" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
