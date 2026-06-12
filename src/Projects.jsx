export default function Projects() {
  const projectList = [
    {
      title: "Professional Developer Portfolio",
      description: "A production-grade, highly responsive web application built to display engineering capabilities, live project work, and internship deliverables.",
      tech: ["React.js", "Tailwind CSS", "Vite", "HTML5"],
      github: "https://github.com",
      live: "http://localhost:5173"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950 text-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4 text-cyan-400">My Projects</h3>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">
            A curated showcase of real-world applications and engineering tasks built during my internship tenure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectList.map((project, index) => (
            <div 
              key={index} 
              className="bg-slate-900 p-6 rounded-xl border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 group"
            >
              <h4 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h4>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, idx) => (
                  <span 
                    key={idx} 
                    className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex space-x-6 border-t border-slate-800 pt-4">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1 transition-colors"
                >
                  GitHub Code ↗
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1 transition-colors"
                >
                  Live Demo ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
