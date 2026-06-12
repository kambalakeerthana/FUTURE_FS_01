export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white px-6">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold mb-3 text-cyan-400">Get In Touch</h3>
          <p className="text-slate-400 text-sm">
            Have an open opportunity, a question, or want to collaborate on a project? Drop a message!
          </p>
        </div>
        
        <form action="https://formspree.io/f/mykandqo" method="POST" className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Full Name
            </label>
            <input 
              type="text" 
              name="name" 
              required 
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400 transition-colors" 
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Email Address
            </label>
            <input 
              type="email" 
              name="email" 
              required 
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400 transition-colors" 
              placeholder="johndoe@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Your Message
            </label>
            <textarea 
              name="message" 
              rows="5" 
              required 
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none" 
              placeholder="Type your message here..."
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-cyan-500/10 cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
