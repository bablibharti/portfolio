const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Babli Bharti
        </h1>

        <p className="mt-4 text-xl text-sky-400">
          Software Engineering Student · Backend & System Design
        </p>

        <p className="mt-6 text-gray-400 leading-relaxed">
          I build secure, scalable web applications and enjoy solving
          real-world problems through clean system design and code.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-sky-500 text-black rounded-lg font-medium hover:bg-sky-400 transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="px-6 py-3 border border-sky-500 text-sky-400 rounded-lg hover:bg-sky-500 hover:text-black transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
