export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1 className="text-xl font-bold text-blue-400">Isra Naswa</h1>
        <ul className="flex gap-8 text-gray-300">
          <li><a href="#about" className="hover:text-white transition">About</a></li>
          <li><a href="#skills" className="hover:text-white transition">Skills</a></li>
          <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        {/* Avatar Ilustrasi */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-6xl mb-8 shadow-lg shadow-blue-500/30">
          👩‍💻
        </div>
        <h2 className="text-5xl font-bold mb-4">
          Halo, Saya <span className="text-blue-400">Isra Naswa</span> 👋
        </h2>
        <p className="text-gray-400 text-xl mb-8">
          Mahasiswa | Web Developer | Semangat Belajar
        </p>
        <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg transition">
          Hubungi Saya
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-6 text-center">Tentang Saya</h3>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <p className="text-gray-400 text-lg text-center leading-relaxed">
            Saya <span className="text-white font-semibold">Isra Naswa Reyka Swahili</span>, 
            seorang mahasiswa yang passionate di bidang web development. 
            Saya senang belajar teknologi baru dan membangun project-project yang bermanfaat. 
            Saat ini sedang mendalami <span className="text-blue-400">Next.js</span> dan 
            pengembangan web modern.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="bg-gray-900 py-20 px-6">
        <h3 className="text-3xl font-bold mb-10 text-center">Skills</h3>
        <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
          {[
            { name: "HTML & CSS", icon: "🎨" },
            { name: "JavaScript", icon: "⚡" },
            { name: "PHP", icon: "🐘" },
            { name: "Next.js", icon: "▲" },
          ].map((skill) => (
            <div key={skill.name} className="bg-gray-800 border border-gray-700 hover:border-blue-500 transition px-6 py-4 rounded-xl flex items-center gap-3">
              <span className="text-2xl">{skill.icon}</span>
              <span className="text-white font-medium">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10 text-center">Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { 
              title: "Project 1", 
              desc: "Deskripsi project pertamamu di sini. Ceritakan apa yang dibuat dan teknologi yang digunakan.",
              tech: ["HTML", "CSS", "JavaScript"]
            },
            { 
              title: "Project 2", 
              desc: "Deskripsi project keduamu di sini. Ceritakan apa yang dibuat dan teknologi yang digunakan.",
              tech: ["PHP", "Next.js"]
            },
          ].map((project) => (
            <div key={project.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition">
              <h4 className="text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-gray-400 mb-4">{project.desc}</p>
              <div className="flex gap-2 flex-wrap">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-gray-900 py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-4">Hubungi Saya</h3>
        <p className="text-gray-400 mb-8">Terbuka untuk kolaborasi dan kesempatan baru!</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href="mailto:emailkamu@gmail.com" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg transition">
            📧 Email Saya
          </a>
          <a href="https://github.com/usernamekamu" className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-full text-lg transition">
            🐙 GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-600 border-t border-gray-800">
        © 2026 Isra Naswa Reyka Swahili. All rights reserved.
      </footer>

    </main>
  );
}