import Education from '../components/Education';
import { Award, TrendingUp } from 'lucide-react';

const EducationPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <Education />
      
      {/* Achievements Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Academic Highlights
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-indigo-100 dark:border-gray-700">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-4 rounded-xl">
                  <Award className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Consistent Performance</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Maintained steady academic performance throughout educational journey with focus on 
                Computer Science and Engineering subjects.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-indigo-100 dark:border-gray-700">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-4 rounded-xl">
                  <TrendingUp className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Continuous Growth</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Dedicated to continuous learning and skill development in web technologies, 
                databases, and modern programming practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationPage;
