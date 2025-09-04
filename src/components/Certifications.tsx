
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
    name: "Google Solution Challenge",
    organization: "DSC",
    year: "2024",
    type: "hackathon",
  },
  {
    id: 3,
    name: "Data Science and DBMS",
    organization: "NPTEL",
    year: "2024",
    type: "certification",
  },
  {
    id: 4,
    name: "Build for Bengaluru Hackathon",
    organization: "Build for Bengaluru",
    year: "2024",
    type: "hackathon",
  },
  {
    id: 5,
    name: "Cidecode Hackathon",
    organization: "Cidecode",
    year: "2024",
    type: "hackathon",
  },
  {
    id: 6,
    name: "Gen AI Hackfest 2025",
    organization: "Gen AI",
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
      return <Rocket className="text-purple" />;
    case "paper":
      return <FileText className="text-green-400" />;
    case "certification":
      return <Award className="text-yellow-400" />;
    case "workshop":
      return <Code className="text-red-400" />;
    default:
      return <Trophy className="text-purple" />;
  }
};

const getTypeBadgeColor = (type: CertificationType) => {
  switch (type) {
    case "course":
      return "bg-blue-500/10 text-blue-400";
    case "hackathon":
      return "bg-purple/10 text-purple";
    case "paper":
      return "bg-green-500/10 text-green-400";
    case "certification":
      return "bg-yellow-500/10 text-yellow-400";
    case "workshop":
      return "bg-red-500/10 text-red-400";
    default:
      return "bg-purple/10 text-purple";
  }
};

const Certifications = () => {
  return (
    <section id="certifications" className="bg-dark-light py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Licenses & Certifications
          </h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Professional certifications, course completions, and recognition from hackathons
            and workshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <Card
              key={cert.id}
              className="glass-card border-none transition-all duration-300 hover:scale-105 hover:shadow-lg group"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-12 w-12 rounded-xl glass-card flex items-center justify-center p-2.5 group-hover:scale-110 transition-transform">
                  {getTypeIcon(cert.type)}
                </div>
                <Badge 
                  variant="outline" 
                  className={`${getTypeBadgeColor(cert.type)}`}
                >
                  {cert.type.charAt(0).toUpperCase() + cert.type.slice(1)}
                </Badge>
              </CardHeader>
              <CardContent className="pt-2">
                <h3 className="font-semibold text-lg mb-2 text-white">
                  {cert.name}
                </h3>
                <p className="text-gray-400 text-sm mb-2">{cert.organization}</p>
                <p className="text-purple-light text-sm flex items-center gap-2">
                  <GraduationCap size={16} />
                  {cert.year}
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
