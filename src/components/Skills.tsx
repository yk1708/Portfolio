import { useRef, type ReactNode } from 'react';
import { Code2, Database, GitBranch, Users } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

type Skill = { name: string; level?: number };
type Category = { title: string; icon: ReactNode; skills: Skill[]; color: string };

const SkillCard = ({ category, index }: { category: Category; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-700 border border-gray-100 dark:border-gray-700 backdrop-blur-sm ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`bg-gradient-to-br ${category.color} p-4 rounded-xl w-fit mb-5 shadow-lg`}>
        <div className="text-white">{category.icon}</div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {category.skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-gray-200 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Technologies",
      icon: <Code2 size={24} />,
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "ReactJS", level: 85 },
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 70 }
      ],
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      skills: [
        { name: "SQL", level: 80 },
        { name: "MongoDB", level: 75 }
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Version Control",
      icon: <GitBranch size={24} />,
      skills: [
        { name: "Git", level: 85 },
        { name: "GitHub", level: 85 }
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Soft Skills",
      icon: <Users size={24} />,
      skills: [
        { name: "Teamwork", level: 90 },
        { name: "Time Management", level: 85 },
        { name: "Problem Solving", level: 88 },
        { name: "Adaptability", level: 87 }
      ],
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
