export default function Projects() {
  const projects = [
    {
      title: "Role-Based To-Do List Web Application",
      tech: ["Django", "MySQL", "Python"],
      description:
        "Created a dynamic task management system with role-specific dashboards for Admins and Users. Enabled task filtering by priority, due date, and status across interactive tabs for streamlined workflow.",
      icon: "📋",
    },
    {
      title: "Smoke Detection & License Plate Recognition",
      tech: ["Python", "TensorFlow", "Keras", "PaddleOCR", "CNN"],
      description:
        "Developed a real-time system to detect vehicle smoke levels from videos and extract license plate information. Integrated PaddleOCR and CNN model for accurate recognition and classification under varied traffic conditions.",
      icon: "🚗",
    },
    {
      title: "Restaurant Management System with Subscription",
      tech: ["Java Swing", "MySQL", "JDBC"],
      description:
        "Developed a desktop-based application to manage restaurant orders, menu, and customer subscriptions. Included loyalty-based discounts and auto-notification features to enhance customer engagement and retention.",
      icon: "🍽️",
    },
    {
      title: "Will Sentiment Analysis affect Elections?",
      tech: ["Python", "NLP", "Machine Learning"],
      description:
        "Built a machine learning model to classify text data based on sentiment (Positive, Negative, Neutral). Concluded that sentimental analysis through social media affects elections.",
      icon: "📊",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">
          Technical <span className="text-purple-500">Projects</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mb-10"></div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{project.icon}</span>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg
                    className="w-6 h-6 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
