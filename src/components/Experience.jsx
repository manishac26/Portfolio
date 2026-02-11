export default function Experience() {
  const experiences = [
    {
      company: "Oasis Infobyte",
      role: "Data Science Intern",
      duration: "June 2025 - July 2025",
      description: [
        "Gained practical experience to handle data, analyse and gather insights from them.",
        "Worked on real-world data science projects and implemented analytical solutions.",
      ],
      color: "purple",
    },
    {
      company: "Encryptix",
      role: "Java Programming Intern",
      duration: "July 2024 - Aug 2024",
      description: [
        "Completed an internship focusing on core Java, OOPs, and GUI development.",
        "Worked on desktop applications using Java Swing and JDBC for database connectivity.",
      ],
      color: "blue",
    },
    {
      company: "Cognifyz",
      role: "Java Development Intern",
      duration: "June 2024 - July 2024",
      description: [
        "Learned to implement real-time logic and follow clean coding practices.",
        "Collaborated using Git for version control and team development.",
      ],
      color: "green",
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          Professional <span className="text-purple-500">Experience</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  </div>
                  <p className="text-purple-400 font-medium text-lg">
                    {exp.company}
                  </p>
                </div>
                <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium whitespace-nowrap">
                  {exp.duration}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {exp.description.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <svg
                      className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
