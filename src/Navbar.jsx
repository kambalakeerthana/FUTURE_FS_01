export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md text-white z-50 shadow-lg border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wider">
          Keerthana.dev
        </h1>
        <div className="hidden md:flex space-x-8 text-sm font-semibold tracking-wide">
          <a href="#home" className="hover:text-cyan-400 transition-colors duration-200">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors duration-200">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors duration-200">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors duration-200">Contact</a>
        </div>
      </div>
    </nav>
  );
}
