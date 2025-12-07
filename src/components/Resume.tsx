import { FileText, Download, Calendar, GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const education = [
    {
      id: 1,
      institution: "New Horizon College of Engineering",
      degree: "Bachelor of Technology - BTech, Computer Science and Engineering (Data Science)",
      duration: "2022 - 2026",
      grade: "Grade: 9.59 CGPA",
      activities: "Planted trees 🌱 on World Environment Day (June 5, 2023)",
      skills: "Team Leadership · Communication · SQL · C/C++ · JavaScript · CSS · HTML · Artificial Intelligence (AI)",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png",
    },
    {
      id: 2,
      institution: "Indirangar Composite PU College",
      degree: "11th and 12th, PCMB",
      duration: "2020 - 2022",
      grade: "Grade: 94.5%",
      activities: "",
      skills: "Public Speaking",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png",
    },
    {
      id: 3,
      institution: "Air Force School Aste",
      degree: "Schooling, LKG - 10th standard",
      duration: "2007 - 2019",
      grade: "Grade: 72.5%",
      activities: "",
      skills: "Basics in Excel",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png",
    },
  ];

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/lovable-uploads/a716150b-ac96-4850-9cbd-44e4c29bd922.png";
    link.download = "Sreejith_Resume.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="resume"
      className="relative py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden"
    >
      {/* Glowing blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-md">
            Resume
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-200 text-lg max-w-3xl mx-auto mb-8">
            My educational background and academic journey
          </p>

          {/* Resume preview & download */}
          <div className="flex justify-center">
            <div className="bg-[#1b1836]/60 backdrop-blur-md border border-purple-500/20 p-4 rounded-2xl shadow-lg max-w-xs transition-all hover:shadow-[0_8px_25px_rgba(139,92,246,0.35)]">
              <img
                src="/lovable-uploads/a716150b-ac96-4850-9cbd-44e4c29bd922.png"
                alt="Resume Preview"
                className="w-full h-auto rounded-lg shadow-lg transition-transform hover:scale-105 cursor-pointer"
                onClick={downloadResume}
              />
              <Button
                variant="default"
                size="lg"
                className="bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-2 mt-4 w-full rounded-xl shadow-md transition"
                onClick={downloadResume}
              >
                <FileText size={18} />
                <span>Download Resume</span>
                <Download size={18} />
              </Button>
            </div>
          </div>
        </div>

        {/* Education section */}
        <div className="animate-slide-up">
          <h3 className="text-2xl font-bold mb-6 flex items-center text-white drop-shadow-sm">
            <GraduationCap size={24} className="mr-2 text-purple-400" />
            Education
          </h3>
          <div className="space-y-6">
            {education.map((item) => (
              <div
                key={item.id}
                className="bg-[#1b1836]/60 border border-purple-500/20 p-6 rounded-2xl backdrop-blur-md shadow-md hover:shadow-[0_8px_20px_rgba(139,92,246,0.25)] transition-all"
              >
                <div className="flex items-start gap-4">
                  {item.logo && (
                    <div className="hidden md:block">
                      <img
                        src={item.logo}
                        alt={item.institution}
                        className="w-12 h-12 object-contain"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start justify-between">
                      <div>
                        <h4 className="text-xl font-semibold text-white">
                          {item.institution}
                        </h4>
                        <p className="text-purple-400">{item.degree}</p>
                      </div>
                      <div className="flex items-center bg-[#24243e]/70 px-3 py-1 rounded-full text-sm mt-2 md:mt-0 text-gray-300 shadow-inner">
                        <Calendar size={14} className="mr-1 text-purple-400" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                    <p className="text-gray-300 mt-2">{item.grade}</p>
                    {item.activities && (
                      <p className="text-gray-300 mt-1">{item.activities}</p>
                    )}
                    <div className="mt-3">
                      <p className="text-gray-400 mb-1 flex items-center">
                        <BookOpen size={14} className="mr-1 text-purple-400" />
                        <span className="font-medium text-white">Skills:</span>
                      </p>
                      <p className="text-gray-300">{item.skills}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
