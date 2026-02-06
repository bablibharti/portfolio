import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaRegCopy } from "react-icons/fa";

const Contact = () => {
  // Function to copy email to clipboard
  const copyEmail = () => {
    navigator.clipboard.writeText("babli.bharti.dev@gmail.com");
    alert("Email copied to clipboard!");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-slate-950">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>

        <p className="text-gray-400 mb-8">
          Interested in internships, open-source collaboration, or discussing
          ideas? Let’s connect.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {/* Email Button */}
          <a
            href="mailto:babli.bharti.dev@gmail.com?subject=Portfolio%20Contact"
            className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-black rounded-lg hover:bg-sky-400 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope /> Email
          </a>

          {/* Copy Email */}
          <button
            onClick={copyEmail}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
          >
            <FaRegCopy /> Copy Email
          </button>

          {/* GitHub */}
          <a
            href="https://github.com/bablibharti"
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub /> GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/babli-bharti-02a0823ab/"
            className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
