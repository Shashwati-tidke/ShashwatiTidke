import { useEffect } from "react";

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            className="font-mono text-xl md:text-2xl font-bold tracking-tight inline-flex items-center gap-1"
          >
            <span className="text-white">&</span>
            <span className="text-blue-400">.hash</span>
          </a>

          <div
            className=" w-7 h-7 text-white relative cursor-pointer z-20 md:hidden pr-12 text-2xl -mt-3"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-white transition-colors">
              Home
            </a>
            <a href="#skills" className="text-gray-300 hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="text-gray-300 hover:text-white transition-colors">
              Projects
            </a>
            <a href="#achievements" className="text-gray-300 hover:text-white transition-colors">
              Achievements
            </a>
            <a href="#experience" className="text-gray-300 hover:text-white transition-colors">
              Experience
            </a>
            <a
              href={resumeUrl}
              download="Shashwati_Tidke_CV.pdf"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Download Resume
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
