import Projects from '../components/Projects';
import { Rocket, Code2, Database, Smartphone } from 'lucide-react';

const ProjectsPage = () => {
  const projectCategories = [
    {
      icon: Smartphone,
      title: 'Web Applications',
      count: '2',
      description: 'Full-stack web solutions',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: Code2,
      title: 'Frontend',
      count: 'React',
      description: 'Modern UI/UX development',
      color: 'from-indigo-600 to-purple-600',
    },
    {
      icon: Database,
      title: 'Backend',
      count: 'APIs',
      description: 'RESTful services',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Rocket,
      title: 'Technologies',
      count: '10+',
      description: 'Modern tech stack',
      color: 'from-pink-600 to-red-600',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Overview Cards */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Project Overview
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {projectCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-100 dark:border-gray-700 group hover:-translate-y-2"
                >
                  <div className={`bg-gradient-to-r ${category.color} p-4 rounded-xl w-fit mb-4 group-hover:rotate-6 transition-transform duration-300 shadow-lg`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {category.count}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Projects />
    </div>
  );
};

export default ProjectsPage;
