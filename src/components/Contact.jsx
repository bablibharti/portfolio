const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-950">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>

        <p className="text-gray-400 mb-8">
          Interested in internships, open-source collaboration, or discussing
          ideas? Let’s connect.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="mailto:babli.bharti.dev@gmail.com?subject=Portfolio%20Contact"
            className="text-sky-400 hover:underline"
          >
            Email
          </a>

          <span className="text-gray-500 text-sm">
            babli.bharti.dev@gmail.com
          </span>

          <a
            href="https://github.com/bablibharti"
            target="_blank"
            className="text-sky-400 hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            className="text-sky-400 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
