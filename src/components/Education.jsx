export default function Education() {
  const coursework = [
    "Data Analysis",
    "Software Engineering",
    "Operating Systems",
    "Algorithms",
    "Artificial Intelligence",
  ];

  return (
    <section id="education" className="py-20 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          Academic <span className="text-purple-500">Background</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-purple-500/30"></div>

          {/* Education Card */}
          <div className="relative flex justify-start md:justify-center">
            <div className="ml-8 md:ml-0 md:w-1/2 md:pr-12">
              <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full border-4 border-gray-950"></div>

                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Bachelor of Technology
                    </h3>
                    <p className="text-purple-400 font-medium">
                      Artificial Intelligence and Data Science
                    </p>
                  </div>
                  <span className="px-4 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium">
                    June 2022 - May 2027
                  </span>
                </div>

                <p className="text-gray-400 mt-4">
                  Karunya Institute of Technology and Science
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">9.59</span>
                  <span className="text-gray-400">/10 CGPA</span>
                  <span className="text-sm text-gray-500">(Till 4th Semester)</span>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-gray-700 text-gray-300 rounded-lg text-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
