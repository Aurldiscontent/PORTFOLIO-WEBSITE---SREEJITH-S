
import { FileText, Download, Calendar, Award, Building, GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  // Sample education data
  const education = [
    {
      id: 1,
      institution: "New Horizon College of Engineering",
      degree: "Bachelor of Technology - BTech, Computer Science and Engineering (Data Science)",
      duration: "2022 - 2026",
      grade: "Grade: 9.59 CGPA",
      activities: "Activities and societies: planting trees 🌱 on world environment day (June 5) 2023",
      skills: "Team Leadership · Communication · SQL · C and C++ basics and advanced · JavaScript · Cascading Style Sheets (CSS) · HTML · Artificial Intelligence (AI)",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png"
    },
    {
      id: 2,
      institution: "Indirangar Composite PU College",
      degree: "11th and 12th, PCMB",
      duration: "Sep 2020 - Sep 2022",
      grade: "Grade: 94.5",
      activities: "",
      skills: "Public Speaking",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png"
    },
    {
      id: 3,
      institution: "Air Force School Aste",
      degree: "Schooling, LKG - 10th standard",
      duration: "Apr 2007 - Mar 2019",
      grade: "Grade: 72.5",
      activities: "",
      skills: "Basics in excel",
      logo: "/lovable-uploads/98819314-6440-4185-89f5-24ce9dace877.png"
    }
  ];

  // Function to download the resume
  const downloadResume = () => {
    // Create an anchor element
    const link = document.createElement('a');
    // Set the href to the image URL
    link.href = '/lovable-uploads/a716150b-ac96-4850-9cbd-44e4c29bd922.png';
    // Set download attribute to suggest a filename
    link.download = 'Sreejith_Resume.png';
    // Append to the document
    document.body.appendChild(link);
    // Trigger the download
    link.click();
    // Remove the element
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="bg-dark-light py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Resume</h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-8">
            My educational background and academic achievements
          </p>
          
          <div className="flex justify-center">
            <div className="glass-card p-4 rounded-xl max-w-xs">
              <img 
                src="/lovable-uploads/a716150b-ac96-4850-9cbd-44e4c29bd922.png" 
                alt="Resume Preview" 
                className="w-full h-auto rounded-lg shadow-lg transition-transform hover:scale-105 cursor-pointer"
                onClick={downloadResume}
              />
              <Button 
                variant="default" 
                size="lg" 
                className="bg-purple hover:bg-purple-light flex items-center gap-2 mt-4 w-full"
                onClick={downloadResume}
              >
                <FileText size={18} />
                <span>Download Resume</span>
                <Download size={18} />
              </Button>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <GraduationCap size={24} className="mr-2 text-purple" />
            <span>Education</span>
          </h3>
          <div className="space-y-6">
            {education.map((item) => (
              <div key={item.id} className="glass-card p-6 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-purple"></div>
                <div className="flex items-start gap-4">
                  {item.logo && (
                    <div className="hidden md:block">
                      <img src={item.logo} alt={item.institution} className="w-12 h-12 object-contain" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start justify-between">
                      <div>
                        <h4 className="text-xl font-semibold">{item.institution}</h4>
                        <p className="text-purple-light">{item.degree}</p>
                      </div>
                      <div className="flex items-center bg-dark/60 px-3 py-1 rounded-full text-sm mt-2 md:mt-0 w-fit">
                        <Calendar size={14} className="mr-1" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                    <p className="text-gray-300 mt-2">{item.grade}</p>
                    {item.activities && <p className="text-gray-300 mt-1">{item.activities}</p>}
                    <div className="mt-3">
                      <p className="text-gray-400 mb-1 flex items-center">
                        <BookOpen size={14} className="mr-1" />
                        <span className="font-medium">Skills:</span>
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
