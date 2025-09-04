
import { TooltipProvider } from "@/components/ui/tooltip";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Badge } from "@/components/ui/badge";

// Define skills data with emojis
const skillsData = {
  machinelearning: [
    { name: "Machine Learning", level: 95, emoji: "🤖" },
    { name: "Deep Learning", level: 90, emoji: "🧠" },
    { name: "NLP", level: 90, emoji: "💬" },
    { name: "Computer Vision", level: 85, emoji: "👁️" },
    { name: "Data Analysis", level: 90, emoji: "📊" },
    { name: "Statistical Analysis", level: 85, emoji: "📈" },
  ],
  programming: [
    { name: "Python", level: 95, emoji: "🐍" },
    { name: "R", level: 85, emoji: "📊" },
    { name: "SQL", level: 85, emoji: "🛢️" },
    { name: "C++", level: 70, emoji: "💻" },
  ],
  frameworks: [
    { name: "TensorFlow", level: 90, emoji: "🔶" },
    { name: "PyTorch", level: 85, emoji: "🔥" },
    { name: "Scikit-learn", level: 90, emoji: "⚙️" },
    { name: "Keras", level: 85, emoji: "🧬" },
    { name: "Pandas", level: 95, emoji: "🐼" },
    { name: "NumPy", level: 90, emoji: "➗" },
  ],
  tools: [
    { name: "Power BI", level: 90, emoji: "📊" },
    { name: "Tableau", level: 85, emoji: "📈" },
    { name: "Jupyter", level: 95, emoji: "📓" },
    { name: "Google Colab", level: 90, emoji: "💻" },
    { name: "PostgreSQL", level: 85, emoji: "🗃️" },
    { name: "Matplotlib", level: 90, emoji: "📉" },
  ],
};

// Skill category component
const SkillCategory = ({ title, skills, emoji }) => {
  return (
    <div className="glass-card p-6 rounded-xl transition duration-300 hover:translate-y-[-5px] hover:shadow-lg">
      <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
        <span className="text-2xl animate-pulse">{emoji}</span> {title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map((skill, index) => (
          <HoverCard key={index}>
            <HoverCardTrigger asChild>
              <div className="glass-card p-3 rounded-lg flex flex-col items-center transition-all hover:scale-105 duration-300 animate-fade-in cursor-pointer" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-12 h-12 flex items-center justify-center mb-3">
                  <span className="text-3xl hover:animate-bounce">{skill.emoji}</span>
                </div>
                <p className="text-gray-300 text-center text-sm">{skill.name}</p>
                <div className="w-full h-1.5 bg-gray-700 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple/70 to-purple rounded-full transition-all duration-1000 ease-out"
                    style={{ width: '0%' }}
                    onAnimationEnd={(e) => {
                      (e.target as HTMLElement).style.width = `${skill.level}%`;
                    }}
                  ></div>
                </div>
              </div>
            </HoverCardTrigger>
            <HoverCardContent className="w-auto p-2">
              <Badge variant="outline" className="bg-purple/20">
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
    <section id="skills" className="bg-dark py-24">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            My technical toolkit spans AI/ML technologies, programming languages, frameworks, and data science tools.
            Here's an overview of my expertise.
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

        <div className="mt-16 glass-card p-8 rounded-xl animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <h3 className="text-2xl font-bold mb-4">Learning & Growth</h3>
          <p className="text-gray-300 mb-4">
            I'm committed to continuous learning and staying updated with the latest advancements in AI, 
            Machine Learning, and data science. Currently exploring:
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
