import { Download, FileText } from 'lucide-react';

const DownloadResume = () => {
  return (
    <section className="py-12 px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <FileText className="w-16 h-16 text-white mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Download My Resume
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            Get a comprehensive overview of my skills, experience, and education
          </p>
          <button
            onClick={() => alert('Add your resume PDF link here')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <Download size={24} />
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default DownloadResume;
