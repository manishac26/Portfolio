export default function Certifications() {
  const certifications = [
    {
      title: "MongoDB Python Developer Path",
      issuer: "MongoDB",
      icon: "🍃",
    },
    {
      title: "AWS DynamoDB",
      issuer: "Infosys Springboard",
      icon: "☁️",
    },
    {
      title: "Java Programming Fundamentals",
      issuer: "Infosys",
      icon: "☕",
    },
    {
      title: "Programming Essentials In Python",
      issuer: "Cisco",
      icon: "🐍",
    },
  ];

  const achievements = [
    {
      title: "Innovate-X Hackathon",
      description: "Ranked among Top 10 Teams for innovative problem-solving and technical execution.",
      icon: "🏆",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          Certifications & <span className="text-purple-500">Achievements</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        {/* Certifications */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-white mb-6">
            Certified Expertise & Upskilling
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:-translate-y-1 group"
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">
                  {cert.icon}
                </span>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {cert.title}
                </h4>
                <p className="text-purple-400 text-sm">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-2xl font-semibold text-white mb-6">
            Notable Accomplishments
          </h3>
          <div className="grid md:grid-cols-1 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-500/10 to-yellow-500/10 p-8 rounded-xl border border-purple-500/30 flex items-start gap-6"
              >
                <span className="text-5xl">{achievement.icon}</span>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-300 text-lg">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
