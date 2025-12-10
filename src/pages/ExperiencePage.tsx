import Experience from '../components/Experience';
import { Code2, Users, Lightbulb, Target } from 'lucide-react';

const ExperiencePage = () => {
  const learnings = [
    {
      icon: Code2,
      title: 'Technical Skills',
      description: 'Gained hands-on experience with React, TypeScript, and modern frontend development practices.',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Worked effectively in a team environment, contributing to collaborative projects and code reviews.',
      color: 'from-indigo-600 to-purple-600',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Developed strong analytical and problem-solving skills through real-world project challenges.',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Target,
      title: 'Professional Growth',
      description: 'Enhanced understanding of software development lifecycle and industry best practices.',
      color: 'from-pink-600 to-red-600',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <Experience />
      
      {/* Key Learnings Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Key Learnings
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {learnings.map((learning, index) => {
              const Icon = learning.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-100 dark:border-gray-600 group hover:-translate-y-1"
                >
                  <div className={`bg-gradient-to-r ${learning.color} p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {learning.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {learning.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExperiencePage;
