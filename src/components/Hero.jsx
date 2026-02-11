export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gray-950 text-white relative overflow-hidden flex items-center"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10"></div>
      
      {/* Animated circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="space-y-6">
          {/* Greeting */}
          <p className="text-purple-400 text-lg font-medium animate-fade-in">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
            <span className="text-white">Manisha</span>{" "}
            <span className="text-purple-500">C</span>
          </h1>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl text-gray-400 font-light">
            Aspiring{" "}
            <span className="text-purple-400 font-medium">ML Engineer</span> &{" "}
            <span className="text-purple-400 font-medium">Full Stack Developer</span>
          </h2>

          {/* Description */}
          <p className="max-w-2xl text-gray-400 text-lg leading-relaxed">
            Building AI-driven systems, computer vision pipelines, and data-centric
            applications focused on real-world problems. Currently pursuing B.Tech in
            AI & Data Science at Karunya Institute of Technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border border-purple-500 text-purple-400 hover:bg-purple-500/10 font-medium rounded-full transition-all duration-300"
            >
              View Projects
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-8">
            <a
              href="mailto:manishakeerthu4@gmail.com"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              title="Email"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/manisha-c-76b33b305"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              title="LinkedIn"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="tel:+916369534052"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              title="Phone"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
