import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Award, Trophy, Code, Book, Rocket, GraduationCap, FileText } from "lucide-react";

type CertificationType = "course" | "hackathon" | "paper" | "certification" | "workshop";

interface Certification {
  id: number;
  name: string;
  organization: string;
  year: string;
  type: CertificationType;
}

const certifications: Certification[] = [
  {
    id: 2,
    name: "GOOGLE SOLUTION CHALLENGE",
    organization: "Hack2Skill",
    year: "2025",
    type: "hackathon",
  },
  {
    id: 3,
    name: "DATA SCIENCE AND DBMS",
    organization: "NPTEL",
    year: "2024",
    type: "certification",
  },
  {
    id: 4,
    name: "HACKVERSE 2025",
    organization: "Manipal Academy Of Higher Education",
    year: "2025",
    type: "hackathon",
  },
  {
    id: 5,
    name: "CIDECODE HACKATHON",
    organization: "PES University",
    year: "2025",
    type: "hackathon",
  },
  {
    id: 6,
    name: "GEN-AI HACKFEST",
    organization: "CMRIT",
    year: "2025",
    type: "hackathon",
  },
  {
    id: 7,
    name: "IBM Data Science Professional Certificate",
    organization: "IBM",
    year: "2024",
    type: "certification",
  },
  {
    id: 8,
    name: "Azure Data Fundamentals",
    organization: "Microsoft",
    year: "2024",
    type: "certification",
  },
  {
    id: 9,
    name: "Ignite Innovation – Makethon & Ideathon",
    organization: "Ignite",
    year: "2024",
    type: "hackathon",
  },
  {
    id: 10,
    name: "Research Paper Publication",
    organization: "Academic Journal",
    year: "2024",
    type: "paper",
  },
  {
    id: 11,
    name: "AI/ML & Data Science Workshop",
    organization: "Various Organizations",
    year: "2024",
    type: "workshop",
  },
];

const getTypeIcon = (type: CertificationType) => {
  switch (type) {
    case "course":
      return <Book className="text-blue-400" />;
    case "hackathon":
      return <Rocket className="text-purple-400" />;
    case "paper":
      return <FileText className="text-green-400" />;
    case "certification":
      return <Award className="text-yellow-400" />;
    case "workshop":
      return <Code className="text-red-400" />;
    default:
      return <Trophy className="text-purple-400" />;
  }
};

const getTypeBadgeColor = (type: CertificationType) => {
  switch (type) {
    case "course":
      return "bg-blue-500/10 text-blue-400 border-blue-400/30";
    case "hackathon":
      return "bg-purple-500/10 text-purple-400 border-purple-400/30";
    case "paper":
      return "bg-green-500/10 text-green-400 border-green-400/30";
    case "certification":
      return "bg-yellow-500/10 text-yellow-400 border-yellow-400/30";
    case "workshop":
      return "bg-red-500/10 text-red-400 border-red-400/30";
    default:
      return "bg-purple-500/10 text-purple-400 border-purple-400/30";
  }
};

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden"
    >
      {/* Glowing blobs for background accent */}
      <div className="absolute top-32 left-16 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-24 right-16 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-md">
            Licenses & Certifications
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-200 text-lg max-w-3xl mx-auto">
            Professional certifications, hackathons, workshops, and research papers that highlight
            my continuous learning and contributions.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {certifications.map((cert) => (
            <Card
              key={cert.id}
              className="bg-[#1b1836]/60 border border-purple-500/20 backdrop-blur-md rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_25px_rgba(139,92,246,0.35)] group"
            >
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
                <div className="h-12 w-12 rounded-xl bg-[#24243e]/70 flex items-center justify-center p-2.5 group-hover:scale-110 transition-transform shadow-inner">
                  {getTypeIcon(cert.type)}
                </div>
                <Badge
                  variant="outline"
                  className={`${getTypeBadgeColor(cert.type)} text-xs font-medium rounded-lg px-2 py-0.5`}
                >
                  {cert.type.charAt(0).toUpperCase() + cert.type.slice(1)}
                </Badge>
              </CardHeader>
              <CardContent className="pt-2">
                <h3 className="font-semibold text-lg mb-2 text-white group-hover:text-purple-400 transition-colors">
                  {cert.name}
                </h3>
                <p className="text-gray-300 text-sm mb-2">{cert.organization}</p>
                <p className="text-purple-400 text-sm flex items-center gap-2">
                  <GraduationCap size={16} /> {cert.year}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
