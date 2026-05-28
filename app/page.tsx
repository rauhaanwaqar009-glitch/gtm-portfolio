export default function Home() {
  const skills = [
    "Apollo",
    "Instantly",
    "GMass",
    "Clay",
    "Prospeo",
    "AI Research",
    "LinkedIn Outreach",
    "Lead Generation",
    "Cold Email",
    "Workflow Automation",
    "CRM Systems",
    "GTM Strategy",
  ];

  return (
    <main className="bg-black text-white overflow-x-hidden selection:bg-white selection:text-black">
      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#030014]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <div className="absolute top-[-10%] left-[20%] h-[600px] w-[600px] rounded-full bg-blue-500/30 blur-3xl animate-pulse" />

        <div className="absolute top-[30%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-500/25 blur-3xl" />

        <div className="absolute bottom-[-10%] left-[-10%] h-[450px] w-[450px] rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="absolute bottom-[10%] right-[20%] h-[350px] w-[350px] rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black" />
      </div>

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="font-semibold tracking-wide text-lg">
            Rauhaan Waqar
          </h1>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 text-center">
        <div className="max-w-6xl">
          <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-xl rounded-full px-5 py-2 text-sm text-gray-300 mb-8 shadow-2xl">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for GTM & Automation Projects
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight">
            Rauhaan
            <span className="block bg-gradient-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent">
              Waqar
            </span>
          </h1>

          <p className="mt-8 text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed">
            GTM Engineer building scalable outbound systems, AI-powered workflows,
            and modern growth infrastructure using automation & data enrichment.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 mt-12">
            <a
              href="https://linkedin.com/in/rauhaan-waqar-4a8774370"
              target="_blank"
              className="bg-white text-black px-8 py-4 rounded-2xl font-medium hover:scale-105 transition shadow-2xl"
            >
              View LinkedIn
            </a>

            <a
              href="#projects"
              className="border border-white/15 bg-white/5 backdrop-blur-xl px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition"
            >
              Explore Projects
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm mb-4">
              About Me
            </p>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Building Modern GTM Systems
            </h2>
          </div>

          <div className="border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[2rem] p-8 shadow-2xl">
            <p className="text-gray-300 text-lg leading-relaxed">
              I specialize in outbound infrastructure, lead generation systems,
              workflow automation, and AI-enhanced GTM operations. My focus is
              creating scalable growth systems that improve prospecting,
              outreach, and operational efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-32 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm mb-4">
              Stack
            </p>
            <h2 className="text-5xl md:text-6xl font-bold">
              Tools & Skills
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <div
                key={skill}
                className="group border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] backdrop-blur-xl rounded-[2rem] p-7 hover:-translate-y-2 hover:border-blue-400/40 transition duration-300 shadow-2xl"
              >
                <p className="text-lg font-medium text-gray-200 group-hover:text-white transition">
                  {skill}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-32 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm mb-4">
              Selected Work
            </p>
            <h2 className="text-5xl md:text-6xl font-bold">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-blue-500/10 to-transparent backdrop-blur-2xl p-10 shadow-2xl hover:scale-[1.02] transition duration-300">
              <div className="absolute top-0 right-0 h-40 w-40 bg-blue-500/20 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6">
                  Automation
                </div>

                <h3 className="text-3xl font-bold mb-6">
                  Clay Workflow Engine
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Built advanced lead enrichment and outbound workflows using
                  Clay for scalable GTM execution and intelligent prospecting.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-purple-500/10 to-transparent backdrop-blur-2xl p-10 shadow-2xl hover:scale-[1.02] transition duration-300">
              <div className="absolute bottom-0 left-0 h-40 w-40 bg-purple-500/20 blur-3xl" />

              <div className="relative z-10">
                <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 mb-6">
                  GTM
                </div>

                <h3 className="text-3xl font-bold mb-6">
                  AI Outbound Infrastructure
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Designed scalable outreach systems using Apollo, Instantly,
                  AI research, and cold email automation for efficient lead
                  generation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center border border-white/10 bg-white/[0.03] backdrop-blur-2xl rounded-[3rem] p-12 shadow-2xl">
          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm mb-4">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Let’s Build Something Great
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Open to collaborations, outbound systems, automation workflows,
            and GTM-focused projects.
          </p>

          <div className="space-y-5 text-lg text-gray-300 mb-10">
            <p>📧 rauhaanwaqar.b@gmail.com</p>
            <p>📱 03212946848</p>
          </div>

          <a
            href="https://linkedin.com/in/rauhaan-waqar-4a8774370"
            target="_blank"
            className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-2xl font-medium hover:scale-105 transition"
          >
            Connect on LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
