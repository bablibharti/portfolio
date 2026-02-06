import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur border-b border-slate-800"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Name */}
        <div className="text-lg font-semibold tracking-wide text-white">
          Babli<span className="text-sky-400">.</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a
            href="#about"
            className="hover:text-white transition"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-white transition"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-white transition"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-white transition"
          >
            Contact
          </a>
        </div>

        {/* Right action */}
        <div className="hidden md:block">
          <a
            href="https://github.com/bablibharti"
            target="_blank"
            className="px-4 py-2 text-sm font-medium border border-slate-700 rounded-lg text-gray-300 hover:border-sky-400 hover:text-sky-400 transition"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
