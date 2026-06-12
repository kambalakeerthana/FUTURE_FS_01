export default function Hero() {
  return (
    <section id="home" className="h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col justify-center items-center px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.05),transparent_60%)]"></div>
      <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-none">
        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Keerthana</span>
      </h2>
      <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mb-10 font-medium leading-relaxed">
        A Full Stack Web Developer focused on building clean, interactive, and highly responsive digital experiences.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 z-10 w-full justify-center max-w-sm">
        <a href="#projects" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-slate-950 font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-cyan-500/20 text-center transform hover:-translate-y-0.5">
          View Projects
        </a>
        <a href="#contact" className="border border-slate-700 bg-slate-900/50 hover:border-cyan-400 px-8 py-4 rounded-xl font-bold transition-all text-center transform hover:-translate-y-0.5">
          Contact Me
        </a>
      </div>
    </section>
  );
}
