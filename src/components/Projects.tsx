import React, { useState, useEffect } from "react";
import { Github, ExternalLink, Code, Database, BarChart2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Define project data
const projectsData = [
  {
    id: 1,
    title: "LLM-Find-My-Fund",
    description:
      "A system leveraging LLMs to help users find appropriate investment funds based on their financial goals, risk tolerance, and preferences.",
    tags: ["ML", "NLP", "LLM", "Finance"],
    github: "#",
    demo: "#",
    category: "Machine Learning",
    icon: <Database className="text-blue-300" size={24} />,
  },
  {
    id: 2,
    title: "Deepfake Detection System",
    description:
      "An advanced deepfake detection system utilizing MTCNN for facial recognition, OpenCV for image processing, and TensorFlow for neural network implementation.",
    tags: ["Computer Vision", "Deep Learning", "TensorFlow", "OpenCV", "MTCNN"],
    github: "#",
    demo: "#",
    category: "Machine Learning",
    icon: <BarChart2 className="text-red-300" size={24} />,
  },
  {
    id: 3,
    title: "Sentiment Analysis using Twitter Data",
    description:
      "A sentiment analysis system that processes Twitter data to determine public opinion and sentiment trends on various topics and brands.",
    tags: ["NLP", "ML", "Twitter API", "Data Analysis"],
    github: "#",
    demo: "#",
    category: "Machine Learning",
    icon: <Database className="text-green-300" size={24} />,
  },
  {
    id: 4,
    title: "Used Car Price Prediction",
    description:
      "Machine learning model that predicts used car prices based on various features like brand, model, year, mileage and more using regression techniques.",
    tags: ["ML", "Regression", "Data Science", "Python"],
    github: "#",
    demo: "#",
    category: "Machine Learning",
    icon: <BarChart2 className="text-amber-300" size={24} />,
  },
  {
    id: 5,
    title: "Portfolio Website",
    description:
      "A fully responsive portfolio website built with React and Tailwind CSS showcasing projects and skills.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind"],
    github: "#",
    demo: "#",
    category: "Frontend",
    icon: <Code className="text-purple-300" size={24} />,
  },
  {
    id: 6,
    title: "Data Visualization Dashboard",
    description:
      "Interactive dashboard for visualizing and analyzing complex datasets with responsive charts and filters.",
    tags: ["D3.js", "JavaScript", "CSS", "Data Visualization"],
    github: "#",
    demo: "#",
    category: "Frontend",
    icon: <BarChart2 className="text-cyan-300" size={24} />,
  },
];

// Tag color mapping
const getTagColor = (tag: string) => {
  const tagMap: Record<string, string> = {
    ML: "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30",
    NLP: "bg-green-500/20 text-green-300 hover:bg-green-500/30",
    LLM: "bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30",
    "Computer Vision": "bg-red-500/20 text-red-300 hover:bg-red-500/30",
    "Deep Learning": "bg-purple-500/20 text-purple-300 hover:bg-purple-500/30",
    TensorFlow: "bg-orange-500/20 text-orange-300 hover:bg-orange-500/30",
    Java: "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30",
    HTML: "bg-red-400/20 text-red-200 hover:bg-red-400/30",
    CSS: "bg-blue-400/20 text-blue-200 hover:bg-blue-400/30",
    JavaScript: "bg-yellow-400/20 text-yellow-200 hover:bg-yellow-400/30",
    Python: "bg-blue-400/20 text-blue-200 hover:bg-blue-400/30",
    "Data Science": "bg-teal-500/20 text-teal-300 hover:bg-teal-500/30",
    OpenCV: "bg-red-400/20 text-red-200 hover:bg-red-400/30",
    MTCNN: "bg-violet-500/20 text-violet-300 hover:bg-violet-500/30",
    Finance: "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30",
    "Twitter API": "bg-sky-500/20 text-sky-300 hover:bg-sky-500/30",
    "Data Analysis": "bg-lime-500/20 text-lime-300 hover:bg-lime-500/30",
    Regression: "bg-fuchsia-500/20 text-fuchsia-300 hover:bg-fuchsia-500/30",
    "D3.js": "bg-orange-400/20 text-orange-200 hover:bg-orange-400/30",
    "Data Visualization": "bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30",
    Tailwind: "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30",
  };

  return tagMap[tag] || "bg-gray-500/20 text-gray-300 hover:bg-gray-500/30";
};

const Projects = () => {
  const [projects, setProjects] = useState(projectsData);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Machine Learning", "Frontend"];

  useEffect(() => {
    if (activeFilter === "All") {
      setProjects(projectsData);
    } else {
      setProjects(
        projectsData.filter((project) => project.category === activeFilter)
      );
    }
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden"
    >
      {/* Glowing blobs */}
      <div className="absolute top-20 right-0 w-1/3 h-1/3 bg-[#8B5CF6]/20 rounded-full filter blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-10 left-0 w-1/4 h-1/4 bg-[#EC4899]/20 rounded-full filter blur-[100px] animate-pulse delay-1000"></div>

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white bg-clip-text text-transparent bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#8B5CF6]">
            My Projects
          </h2>
          <div className="w-20 h-1 bg-[#8B5CF6] mx-auto mb-6"></div>
          <p className="text-gray-200 text-lg max-w-3xl mx-auto">
            Here are some of my projects showcasing my expertise in Machine
            Learning, Deep Learning, NLP, and Computer Vision and Satellite
            Imagery.
          </p>
        </div>

        {/* Project filtering */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              className={`transition-all duration-300 ${
                activeFilter === category
                  ? "bg-[#8B5CF6] hover:bg-purple-500 text-white"
                  : "border-white/10 text-gray-200 hover:bg-white/10"
              }`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="glass-card border border-[#8B5CF6]/20 rounded-xl overflow-hidden transition-all duration-500 hover:translate-y-[-5px] hover:shadow-[0_10px_25px_-5px_rgba(139,92,246,0.5)] bg-white/5 backdrop-blur-md"
            >
              <div className="h-40 bg-gradient-to-br from-[#8B5CF6]/20 to-[#24243e] flex flex-col items-center justify-center p-4">
                <div className="mb-3">{project.icon}</div>
                <h3 className="text-2xl font-bold text-white text-center">
                  {project.title}
                </h3>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className={`${getTagColor(tag)} font-normal`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="text-gray-300 mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 border-white/20 text-gray-200 hover:bg-white/10 transition-all duration-300"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </a>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="flex items-center gap-2 bg-[#8B5CF6] hover:bg-purple-500 text-white transition-all duration-300"
                    asChild
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      <span>Demo</span>
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-200 mb-4">
            Interested in more of my work?
          </p>
          <Button
            variant="default"
            size="lg"
            className="bg-[#8B5CF6] hover:bg-purple-500 text-white transition-all duration-300"
            asChild
          >
            <a
              href="https://github.com/Aurldiscontent"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github size={20} />
              <span>Visit my GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
