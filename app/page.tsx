"use client";
import { useState } from "react";
import Image from "next/image";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="overflow-x-hidden scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-purple-600 text-white z-50 shadow-md">
        <div className="flex justify-between items-center px-6 md:px-10 py-4">
          <h1 className="text-2xl md:text-4xl font-bold">MY PORTFOLIO</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-xl">
            <li>
              <a href="#home" className="hover:text-yellow-300 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-yellow-300 transition">
                About
              </a>
            </li>
            <li>
              <a href="#academics" className="hover:text-yellow-300 transition">
                Academics
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-yellow-300 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-yellow-300 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-yellow-300 transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-4xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className="md:hidden flex flex-col items-center gap-5 py-6 bg-purple-700 text-lg">
            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#academics" onClick={() => setMenuOpen(false)}>
                Academics
              </a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
        )}
      </nav>
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[100vh] flex flex-col-reverse md:flex-row items-center justify-center gap-16 px-6 md:px-20 py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50"
      >
        <div className="max-w-2xl text-center md:text-left">
          <p className="text-purple-600 text-xl font-semibold mb-3">
            Hello, I'm
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Raga Swetha</h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-700 mb-6">
            Frontend Developer
          </h2>
          <p className="text-lg text-gray-600 leading-8 mb-8">
            Passionate Frontend Developer focused on creating responsive and
            user-friendly web applications using React.js, Next.js and Tailwind
            CSS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="bg-purple-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-purple-700 hover:scale-105 transition"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-xl hover:bg-purple-600 hover:text-white transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="mb-10 md:mb-0">
          <Image
            src="/mee white.png"
            alt="Raga Swetha"
            width={450}
            height={500}
            className="rounded-3xl shadow-2xl w-72 md:w-[450px] h-auto"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 px-6 md:px-20 bg-white py-12">
        <div className="max-w-6xl mx-auto w-full">
          <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-purple-100 max-w-5xl mx-auto">
            <p className="text-purple-600 font-semibold uppercase mb-4">
              About Me
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Passionate Frontend Developer
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-10">
              I am Raga Swetha, a passionate Frontend Developer with a strong
              interest in creating responsive and user-friendly web
              applications. I have hands-on experience in React.js, Next.js and
              Tailwind CSS, and enjoy transforming ideas into interactive
              digital experiences.
            </p>
          </div>
        </div>
      </section>
      {/* Academics */}
      <section
        id="academics"
        className="scroll-mt-24 min-h-[calc(100vh-96px)] px-6 md:px-20 pt-12 pb-8 bg-gray-50"
      >
        <h2 className="text-4xl md:text-4xl font-bold text-purple-600 text-center mb-8">
          Academics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto w-full">
          {[
            {
              title: "MCA",
              degree: "Master of Computer Applications",
              college: "Manonmaniam Sundaranar University, Tirunelveli",
              year: "2024 - 2026",
            },
            {
              title: "BCA",
              degree: "Bachelor of Computer Applications",
              college: "Sri Sarada College for Women, Tirunelveli",
              year: "2021 - 2024",
            },
            {
              title: "HSC",
              degree: "Higher Secondary Education",
              college: "St. John's Higher Secondary School, Veeravanallur",
              year: "2020 - 2021",
            },
            {
              title: "SSLC",
              degree: "Secondary School Education",
              college: "St. John's Higher Secondary School, Veeravanallur",
              year: "2018 - 2019",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-purple-600">
                {item.title}
              </h3>
              <p className="mt-3">{item.degree}</p>
              <p className="text-gray-500 mt-2">{item.college}</p>
              <p className="text-gray-500">{item.year}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Skills */}
      <section
        id="skills"
        className="flex flex-col px-6 md:px-20 bg-white py-12"
      >
        <h2 className="text-4xl md:text-4xl font-bold text-purple-600 text-center mb-10">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">
          {[
            ["Programming Languages", "Python"],
            [
              "Frontend Development",
              "HTML, CSS, JavaScript, React.js, Next.js",
            ],
            ["Backend Development", "Node.js"],
            ["Database", "SQL"],
            ["Libraries", "NumPy, Pandas, Matplotlib, SciPy"],
            ["Tools & Technologies", "Git, GitHub, Power BI, Excel"],
          ].map(([title, desc], index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100 hover:border-purple-500 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-purple-600 mb-4">
                {title}
              </h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="scroll-mt-20 px-6 md:px-20 pt-20 pb-14 bg-gray-50"
      >
        <h2 className="text-4xl md:text-4xl font-bold text-purple-600 text-center mb-10">
          Projects
        </h2>
        <div className="space-y-10 max-w-6xl mx-auto w-full">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <p className="text-purple-600 font-semibold mb-2">Major Project</p>
            <h3 className="text-3xl font-bold mb-4">
              AI-Based Real-Time Driver Drowsiness Detection System Using CNN
              and LSTM
            </h3>
            <p className="text-gray-600 leading-8">
              Developed a real-time driver monitoring system using CNN and LSTM
              models to detect drowsiness through facial expressions and eye
              movement analysis.
            </p>
            <p className="mt-4 font-medium text-purple-600">
              Python • CNN • LSTM • OpenCV • Deep Learning
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <p className="text-purple-600 font-semibold mb-2">Mini Project</p>
            <h3 className="text-3xl font-bold mb-4">
              Blockchain-Based Carbon Footprint Tracking in Supply Chains
            </h3>
            <p className="text-gray-600 leading-8">
              Built a blockchain-powered solution to track carbon emissions
              across supply chain activities with secure and transparent data
              storage.
            </p>
            <p className="mt-4 font-medium text-purple-600">
              Blockchain • React.js • Node.js • Smart Contracts
            </p>
          </div>
        </div>
      </section>
      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 pt-10 pb-12 px-6 md:px-20 bg-gradient-to-br from-purple-50 to-pink-50"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center text-purple-600 mb-12">
          Get In Touch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">Email</h3>
            <p className="break-all text-gray-700">
              swethasubramanian.rs@gmail.com
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">
              Location
            </h3>
            <p className="text-gray-700">Tirunelveli, Tamil Nadu</p>
          </div>
        </div>
      </section>
    </main>
  );
}
