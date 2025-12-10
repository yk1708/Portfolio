import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import DownloadResume from '../components/DownloadResume';
import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, FolderGit2, Code2, ArrowRight } from 'lucide-react';

const Home = () => {
  const quickLinks = [
    { title: 'Education', icon: GraduationCap, path: '/education', color: 'from-blue-600 to-indigo-600', description: 'Academic Background' },
    { title: 'Experience', icon: Briefcase, path: '/experience', color: 'from-indigo-600 to-purple-600', description: 'Professional Journey' },
    { title: 'Projects', icon: FolderGit2, path: '/projects', color: 'from-purple-600 to-pink-600', description: 'My Work' },
    { title: 'Skills', icon: Code2, path: '/skills', color: 'from-pink-600 to-red-600', description: 'Tech Stack' },
  ];

  return (
    <div>
      <Hero />
      
      {/* Quick Navigation Section */}
      <section className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Explore My Portfolio
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={index}
                  to={link.path}
                  className="group bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-100 dark:border-gray-600 hover:-translate-y-2"
                >
                  <div className={`bg-gradient-to-r ${link.color} p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-between">
                    {link.title}
                    <ArrowRight className="text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" size={20} />
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{link.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-indigo-600 to-purple-600">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Years of Study', value: '4+' },
              { label: 'Projects Completed', value: '2+' },
              { label: 'Technologies', value: '10+' },
              { label: 'CGPA', value: '7.15' },
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/90 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DownloadResume />
      <ContactForm />
    </div>
  );
};

export default Home;
