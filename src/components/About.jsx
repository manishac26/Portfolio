export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          About <span className="text-purple-500">Me</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Enthusiastic and collaborative individual with excellent communication 
              and interpersonal skills. Passionate about mentoring peers, simplifying 
              complex concepts, and fostering a supportive learning environment.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Experienced in public speaking and a confident debate participant, with 
              a strong ability to present ideas clearly and persuasively in both team 
              and individual settings.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Currently pursuing B.Tech in Artificial Intelligence and Data Science, 
              focusing on building AI-driven systems, computer vision pipelines, and 
              data-centric applications for real-world problems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
              <h3 className="text-3xl font-bold text-purple-500">9.59</h3>
              <p className="text-gray-400 mt-2">CGPA (Till 4th Sem)</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
              <h3 className="text-3xl font-bold text-purple-500">3+</h3>
              <p className="text-gray-400 mt-2">Internships</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
              <h3 className="text-3xl font-bold text-purple-500">4+</h3>
              <p className="text-gray-400 mt-2">Projects</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
              <h3 className="text-3xl font-bold text-purple-500">5+</h3>
              <p className="text-gray-400 mt-2">Certifications</p>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="mt-12 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Languages</h3>
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 bg-gray-700 rounded-full text-gray-300">
              English <span className="text-purple-400">(Fluent)</span>
            </span>
            <span className="px-4 py-2 bg-gray-700 rounded-full text-gray-300">
              Tamil <span className="text-purple-400">(Fluent)</span>
            </span>
            <span className="px-4 py-2 bg-gray-700 rounded-full text-gray-300">
              Baduga <span className="text-purple-400">(Native)</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
