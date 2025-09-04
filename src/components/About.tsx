
import { User, Code, Lightbulb, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="bg-dark py-24">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">About Me</h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg">
            My Name is Sreejith S, I am a Pre-Final Year BTech Student pursuing Computer Science 
            and Engineering (Data Science) at New Horizon College Of Engineering, with a deep 
            passion for Data Science and Statistical Analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Technical Skills Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/10 rounded-lg flex items-center justify-center mb-4">
              <Code size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Technical Skills</h3>
            <p className="text-gray-400">
              Proficient in Data Analysis with Python, Machine Learning, and Data Visualization
              using Power BI and Tableau.
            </p>
          </div>

          {/* Problem Solving Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/10 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Problem Solving</h3>
            <p className="text-gray-400">
              Strong analytical mindset with excellent problem-solving abilities and a focus on
              statistical methods.
            </p>
          </div>

          {/* Leadership Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/10 rounded-lg flex items-center justify-center mb-4">
              <User size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Leadership</h3>
            <p className="text-gray-400">
              Experienced in team leadership with strong communication skills and a track record
              of successful collaboration.
            </p>
          </div>

          {/* Achievements Card */}
          <div className="glass-card p-6 rounded-xl transition-transform hover:scale-105 duration-300">
            <div className="w-14 h-14 bg-purple/10 rounded-lg flex items-center justify-center mb-4">
              <Award size={28} className="text-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Achievements</h3>
            <p className="text-gray-400">
              Government Certified in C/C++ from NICT, with active participation in various
              Data Science workshops.
            </p>
          </div>
        </div>

        <div className="mt-16 p-8 glass-card rounded-xl">
          <h3 className="text-2xl font-bold mb-4">My Journey</h3>
          <p className="text-gray-300 mb-4">
            As a dedicated Computer Science student specializing in Data Science, I've developed
            a strong foundation in statistical analysis and data manipulation. My passion lies in
            extracting meaningful insights from complex datasets.
          </p>
          <p className="text-gray-300 mb-4">
            I combine technical expertise in Python, Machine Learning, and visualization tools
            with strong soft skills in communication and leadership. This unique blend allows me
            to not only analyze data effectively but also communicate findings clearly to stakeholders.
          </p>
          <p className="text-gray-300">
            I pride myself on being hardworking and punctual, consistently delivering high-quality
            work while maintaining strong academic performance. My goal is to leverage these skills
            to make meaningful contributions to the field of Data Science.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
