export default function About() {
  const skills = [
    "HTML5 / CSS3", 
    "JavaScript (ES6+)", 
    "React.js", 
    "Tailwind CSS", 
    "Node.js", 
    "Express", 
    "MongoDB", 
    "Git & GitHub"
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 text-white px-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-6 text-cyan-400 border-b border-slate-800 pb-2 inline-block">
            About Me
          </h3>
          <p className="text-slate-300 leading-relaxed mb-4">
            Hello! I'm Keerthana, an aspiring Full Stack Developer driven by a passion for creating impactful web applications. I love breaking down complex layouts into clean, organized components.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Through my internship, I'm sharpening my engineering skills and learning how to build sites that are fast, accessible, and ready for production environments.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-semibold mb-6 text-slate-200">Technical Skills</h4>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="bg-slate-950 border border-slate-800 text-cyan-400 px-4 py-2 rounded-lg text-sm font-medium tracking-wide shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
