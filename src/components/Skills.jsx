export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "Java", "JavaScript", "HTML", "CSS", "SQL"],
      icon: "💻",
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "FastAPI", "Django", "Tailwind CSS", "Flask"],
      icon: "🛠️",
    },
    {
      title: "Tools & Platforms",
      skills: ["Git/GitHub", "VS Code", "MongoDB", "MySQL", "Power BI", "Docker", "PostgreSQL"],
      icon: "⚙️",
    },
    {
      title: "Methodologies",
      skills: ["Agile/Scrum Basics", "Responsive Web Design", "RESTful APIs"],
      icon: "📐",
    },
  ];

  const interests = [
    "Machine Learning",
    "Full Stack Development",
    "Computer Vision",
    "Data Science",
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          Technical <span className="text-purple-500">Stack</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gray-700 hover:bg-purple-500/20 text-gray-300 hover:text-purple-400 rounded-lg transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Areas of Interest */}
        <div className="mt-12 bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-8 rounded-xl border border-purple-500/30">
          <h3 className="text-2xl font-bold text-white mb-6">
            Areas of <span className="text-purple-500">Interest</span>
          </h3>
          <div className="flex flex-wrap gap-4">
            {interests.map((interest) => (
              <span
                key={interest}
                className="px-6 py-3 bg-purple-500/20 text-purple-400 rounded-full text-lg font-medium hover:bg-purple-500/30 transition-colors"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
