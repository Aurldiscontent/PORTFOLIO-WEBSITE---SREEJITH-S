import { User, Code, Lightbulb, Award } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden"
    >
      {/* Decorative glowing blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full filter blur-[120px]"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/20 rounded-full filter blur-[160px]"></div>

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            About Me
          </h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-200 text-lg leading-relaxed">
            My name is{" "}
            <span className="font-semibold text-white">Sreejith S</span>. I am
            a Final Year BTech student pursuing Computer Science and
            Engineering (Data Science) at New Horizon College of Engineering. I
            am currently working as a{" "}
            <span className="text-purple font-semibold">
              Project Trainee at DRDO
            </span>{" "}
            for the past 3 months, where I focused on analyzing{" "}
            <span className="font-semibold">SAR satellite imagery</span>, using{" "}
            <span className="font-semibold">SNAP</span> and various{" "}
            <span className="font-semibold">change detection tools</span> to
            extract meaningful insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Technical Skills Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/20 rounded-lg flex items-center justify-center mb-4">
              <Code size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Technical Skills</h3>
            <p className="text-gray-300">
              Proficient in Python, Machine Learning, and Data Visualization
              using Power BI and Tableau. Experienced in satellite image
              analysis (SAR), SNAP, and change detection techniques.
            </p>
          </div>

          {/* Problem Solving Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/20 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Problem Solving</h3>
            <p className="text-gray-300">
              Strong analytical mindset with excellent problem-solving abilities
              and practical experience in solving real-world challenges during
              my DRDO project.
            </p>
          </div>

          {/* Leadership Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/20 rounded-lg flex items-center justify-center mb-4">
              <User size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            <p className="text-gray-300">
              Experienced in team collaboration with strong communication skills
              and a proven ability to coordinate projects effectively.
            </p>
          </div>

          {/* Achievements Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/20 rounded-lg flex items-center justify-center mb-4">
              <Award size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Achievements</h3>
            <p className="text-gray-300">
              Government Certified in C/C++ from NICT, with active participation
              in Data Science workshops and hands-on project experience at DRDO.
            </p>
          </div>
        </div>

        <div className="mt-16 p-8 glass-card rounded-xl">
          <h3 className="text-2xl font-bold mb-4 text-white">My Journey</h3>
          <p className="text-gray-200 mb-4 leading-relaxed">
            As a dedicated Computer Science student specializing in Data
            Science, I’ve developed a strong foundation in statistical analysis,
            data manipulation, and machine learning. My passion lies in
            extracting meaningful insights from complex datasets.
          </p>
          <p className="text-gray-200 mb-4 leading-relaxed">
            During my internship as a{" "}
            <span className="text-purple font-semibold">
              Project Trainee at DRDO
            </span>
            , I worked extensively on{" "}
            <span className="font-semibold">
              Synthetic Aperture Radar (SAR) satellite images
            </span>
            , applying <span className="font-semibold">SNAP</span> and advanced
            change detection methods to analyze temporal variations. This
            experience has strengthened my technical expertise while exposing me
            to real-world defense research applications.
          </p>
          <p className="text-gray-200 leading-relaxed">
            I combine technical expertise in Python, Machine Learning, and
            visualization tools with strong soft skills in communication and
            leadership. My goal is to leverage these skills to contribute
            meaningfully to the field of Data Science.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
