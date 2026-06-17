import Image from "next/image";
export default function Home(){
  return(
    <main>
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center bg-purple-500 text-white p-4">
         <h1 className="text-3xl font-bold"> 
         MY PORTFOLIO
       </h1>
       <ul className="flex gap-5 text-xl">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#academics">Academics</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
       </ul>
      </nav>
      <section id="home" className="h-screen flex items-center justify-between px-20 bg-gradient-to-br from-purple-50 to-pink-50">
       <div className="max-w-xl">
          <h1 className="text-6xl font-bold mb-4">
             Hi I'm Raga Swetha
          </h1>
          <h2 className="text-3xl font-semibold mb-6">
            Frontend Developer
          </h2>
        <p className="text-lg text-gray-600">
           Transforming ideas into responsive and engaging web experiences through modern frontend technologies. 
           Passionate about continuous learning and creating impactful digital solutions.
        </p>
      </div>

      <Image
        src="/mee white.png"
        alt="Raga Swetha"
        width={450}
        height={500}
        className="rounded-xl border-4 border-black shadow-lg"
       />
      </section>
      <section id="about" className="min-h-screen px-20 py-20 bg-white">
         <h2 className="text-5xl font-bold text-purple-600 mb-8">
            About 
         </h2>
       <p className="text-lg leading-9 text-gray-700 max-w-4xl">
            I am Raga Swetha, a passionate Frontend Developer with a strong
            interest in creating responsive and user-friendly web applications.
            I have hands-on experience in React.js, Next.js, and Tailwind CSS,
            and enjoy transforming ideas into interactive digital experiences.
       </p>
       <a
      href="/resume.pdf"
      download
      className="inline-block mt-8 bg-purple-600 text-white px-6 py-3 rounded-lg"
    >
      Download Resume
    </a>
      </section>
      <section id="academics" className="min-h-screen px-20 py-20 bg-gray-50">
        <h2 className="text-5xl font-bold text-purple-600 mb-12 text-center">
             Academics
          </h2>

       <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">

      {/* MCA */}
        <div className="bg-white shadow-lg rounded-2xl p-8 border-l-4 border-purple-600 hover:scale-105 transition">
          <h3 className="text-2xl font-bold text-purple-600">MCA</h3>
        <p className="text-gray-700 mt-3">
           Master of Computer Applications
        </p>
        <p className="text-gray-500 mt-2">
         Manonmaniam Sundaranar University,Tirunelveli
       </p>
       <p className="text-gray-500">
         2024 - 2026
       </p>
     </div>

    {/* BCA */}
    <div className="bg-white shadow-lg rounded-2xl p-8 border-l-4 border-purple-600 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-600">BCA</h3>
      <p className="text-gray-700 mt-3">
        Bachelor of Computer Applications
      </p>
      <p className="text-gray-500 mt-2">
        Sri Sarada College for Womens, Tirunelveli
      </p>
      <p className="text-gray-500">
        2021 - 2024
      </p>
    </div>

    {/* HSC */}
    <div className="bg-white shadow-lg rounded-2xl p-8 border-l-4 border-purple-600 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-600">HSC</h3>
      <p className="text-gray-700 mt-3">
        Higher Secondary Education
      </p>
      <p className="text-gray-500 mt-2">
        St.John's Higher Secondary School,Veeravanallur
      </p>
      <p className="text-gray-500">
        2020 - 2021
      </p>
    </div>

    {/* SSLC */}
    <div className="bg-white shadow-lg rounded-2xl p-8 border-l-4 border-purple-600 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-600">SSLC</h3>
      <p className="text-gray-700 mt-3">
        Secondary School Education
      </p>
      <p className="text-gray-500 mt-2">
       St.John's Higher Secondary School,Veeravanallur
      </p>
      <p className="text-gray-500">
        2018 - 2019
      </p>
    </div>
  </div>
</section>
<section id="skills" className="min-h-screen px-20 py-20 bg-white">
  <h2 className="text-5xl font-bold text-purple-600 text-center mb-12">
    Skills
  </h2>
  <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
    {/* Programming Languages */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Programming Languages
      </h3>
      <p>Python</p>
    </div>
    {/* Frontend */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Frontend Development
      </h3>
      <p>HTML, CSS, JavaScript, React.js, Next.js</p>
    </div>
    {/* Backend */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Backend Development
      </h3>
      <p>Node.js</p>
    </div>
    {/* Database */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Database
      </h3>
      <p>SQL</p>
    </div>
    {/* Libraries */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Libraries
      </h3>
      <p>NumPy, Pandas, Matplotlib, SciPy</p>
    </div>

    {/* Tools */}
    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
        Tools & Technologies
      </h3>
      <p>Git, GitHub,PowerBi, Excel</p>
    </div>
  </div>
  </section>
  <section id="projects" className="min-h-screen px-20 py-20">
  <h2 className="text-5xl font-bold text-purple-600 text-center mb-16">
    Projects
  </h2>

  <div className="space-y-20">

    {/* Major Project */}
    <div className="flex items-center justify-between gap-12">
      <div className="flex-1">
        <p className="text-purple-600 font-semibold mb-2">
          Major Project
        </p>

        <h3 className="text-3xl font-bold mb-4">
          AI-Based Real-Time Driver Drowsiness Detection System
        </h3>

        <p className="text-gray-600 leading-8">
          Developed a real-time driver monitoring system using CNN and LSTM
          models to detect drowsiness through facial expressions and eye
          movement analysis. The system provides alerts to improve road safety
          and reduce accidents caused by driver fatigue.
        </p>

        <p className="mt-4 font-medium text-purple-600">
          Python • CNN • LSTM • OpenCV • Deep Learning
        </p>
      </div>

      
    </div>

    {/* Mini Project */}
    <div className="flex items-center justify-between gap-12 flex-row-reverse">
      <div className="flex-1">
        <p className="text-purple-600 font-semibold mb-2">
          Mini Project
        </p>

        <h3 className="text-3xl font-bold mb-4">
          Blockchain-Based Carbon Footprint Tracking in Supply Chains
        </h3>

        <p className="text-gray-600 leading-8">
          Built a blockchain-powered solution to track carbon emissions across
          supply chain activities. The system ensures transparency, secure data
          storage, and reliable sustainability reporting.
        </p>

        <p className="mt-4 font-medium text-purple-600">
          Blockchain • HTML • CSS •React JS •Node JS •Smart Contracts 
        </p>
      </div>
      </div>
      </div>
   </section>
       <section
  id="contact"
  className="min-h-screen flex flex-col justify-center px-20 py-20 bg-gradient-to-br from-purple-50 to-pink-50"
>
  <h2 className="text-5xl font-bold text-purple-600 text-center mb-12">
    Get In Touch
  </h2>

  <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">

    <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
         Email
      </h3>

      <p className="text-lg text-gray-700 break-all">
        swethasubramanian.rs@gmail.com
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-600 mb-4">
         Location
      </h3>

      <p className="text-lg text-gray-700">
        Tirunelveli, Tamil Nadu
      </p>
    </div>

  </div>
</section>
    </main>
    
  );
}