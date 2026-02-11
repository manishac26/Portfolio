export default function Contact() {
  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: "Phone",
      value: "+91 6369534052",
      href: "tel:+916369534052",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: "Email",
      value: "manishakeerthu4@gmail.com",
      href: "mailto:manishakeerthu4@gmail.com",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      label: "LinkedIn",
      value: "linkedin.com/in/manisha-c-76b33b305",
      href: "https://www.linkedin.com/in/manisha-c-76b33b305",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2 text-center">
          Get In <span className="text-purple-500">Touch</span>
        </h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto mb-6"></div>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          I'm currently looking for new opportunities. Whether you have a question
          or just want to say hi, feel free to reach out!
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.href}
              target={info.label === "LinkedIn" ? "_blank" : undefined}
              rel={info.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/20 text-center group"
            >
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{info.label}</h3>
              <p className="text-gray-400 text-sm break-all">{info.value}</p>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500">
            Designed & Built by{" "}
            <span className="text-purple-500 font-medium">Manisha C</span>
          </p>
          <p className="text-gray-600 text-sm mt-2">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </section>
  );
}
