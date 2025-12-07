import { TooltipProvider } from "@/components/ui/tooltip";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";

// Define skills data with emojis (with varied percentages)
const skillsData = {
  machinelearning: [
    { name: "Machine Learning", level: 95, emoji: "🤖" },
    { name: "Deep Learning", level: 88, emoji: "🧠" },
    { name: "NLP", level: 82, emoji: "💬" },
    { name: "Computer Vision", level: 76, emoji: "👁️" },
    { name: "Data Analysis", level: 91, emoji: "📊" },
    { name: "Statistical Analysis", level: 79, emoji: "📈" },
  ],
  programming: [
    { name: "Python", level: 96, emoji: "🐍" },
    { name: "R", level: 74, emoji: "📊" },
    { name: "SQL", level: 81, emoji: "🛢️" },
    { name: "C++", level: 65, emoji: "💻" },
  ],
  frameworks: [
    { name: "TensorFlow", level: 87, emoji: "🔶" },
    { name: "PyTorch", level: 83, emoji: "🔥" },
    { name: "Scikit-learn", level: 92, emoji: "⚙️" },
    { name: "Keras", level: 78, emoji: "🧬" },
    { name: "Pandas", level: 95, emoji: "🐼" },
    { name: "NumPy", level: 89, emoji: "➗" },
  ],
  tools: [
    { name: "Power BI", level: 86, emoji: "📊" },
    { name: "Tableau", level: 80, emoji: "📈" },
    { name: "Jupyter", level: 97, emoji: "📓" },
    { name: "Google Colab", level: 92, emoji: "💻" },
    { name: "PostgreSQL", level: 77, emoji: "🗃️" },
    { name: "Matplotlib", level: 85, emoji: "📉" },
  ],
};

// Skill category card
const SkillCategory = ({ title, skills, emoji }) => {
  return (
    <div className="glass-card p-6 rounded-2xl transition duration-300 hover:translate-y-[-5px] hover:shadow-[0_8px_20px_rgba(139,92,246,0.3)] bg-[#1b1836]/40 backdrop-blur">
      <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
        <span className="text-2xl animate-pulse">{emoji}</span> {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map((skill, index) => (
          <HoverCard key={index}>
            <HoverCardTrigger asChild>
              <div
                className="bg-[#24243e]/60 p-3 rounded-lg flex flex-col items-center transition-all hover:scale-105 duration-300 cursor-pointer backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-3">
                  <span className="text-3xl hover:animate-bounce">{skill.emoji}</span>
                </div>
                <p className="text-gray-300 text-center text-sm">{skill.name}</p>
                <div className="w-full h-1.5 bg-gray-700 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-auto p-2 bg-[#302b63]/90 border border-purple-500/30">
              <Badge variant="outline" className="bg-purple-500/20 text-gray-200 border-purple-400/30">
                {skill.level}% Proficiency
              </Badge>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden"
    >
      {/* Glowing blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-md">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-200 text-lg max-w-3xl mx-auto">
            My technical toolkit spans AI/ML technologies, programming languages, frameworks, 
            and data science tools. Here’s an overview of my expertise.
          </p>
        </div>

        <TooltipProvider>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up">
            <SkillCategory title="Machine Learning & AI" skills={skillsData.machinelearning} emoji="🧠" />
            <SkillCategory title="Programming Languages" skills={skillsData.programming} emoji="💻" />
            <SkillCategory title="Frameworks & Libraries" skills={skillsData.frameworks} emoji="🧪" />
            <SkillCategory title="Tools & Technologies" skills={skillsData.tools} emoji="🛠️" />
          </div>
        </TooltipProvider>

        {/* Learning & Growth section */}
        <div className="mt-16 bg-[#1b1836]/60 border border-purple-500/30 p-8 rounded-2xl backdrop-blur-md shadow-lg animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <h3 className="text-2xl font-bold mb-4 text-white">Learning & Growth</h3>
          <p className="text-gray-200 mb-4">
            I'm committed to continuous learning and staying updated with the latest advancements 
            in AI, Machine Learning, and data science. Currently exploring:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Large Language Models and their applications</li>
            <li>Reinforcement Learning with Human Feedback (RLHF)</li>
            <li>Edge AI and deployment optimization</li>
            <li>MLOps and model monitoring at scale</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
