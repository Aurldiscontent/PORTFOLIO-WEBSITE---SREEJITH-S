import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import profilePic from "@/components/GATE_PHOTO.jpg"; // ✅ Import your image

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden">
      {/* Background animated blobs */}
      <div className="absolute top-20 right-0 w-1/2 h-1/2 bg-purple-500/20 rounded-full filter blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-10 left-0 w-1/3 h-1/3 bg-pink-500/20 rounded-full filter blur-[100px] animate-pulse delay-2000"></div>
      <div className="absolute top-1/3 left-1/2 w-1/4 h-1/4 bg-blue-500/20 rounded-full filter blur-[90px] animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          
          {/* Left content */}
          <div className="w-full md:w-3/5 text-left space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gradient">Hello, I'm Sreejith S</span>
              <br />
              <span className="text-gradient-purple">Project Trainee at DRDO</span>
            </h1>

            <p
              className="text-lg md:text-xl text-gray-300 max-w-2xl animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              Specializing in Machine Learning, Deep Learning, NLP, and Computer Vision, with a focus on satellite imagery analysis. Passionate about transforming complex data into actionable insights and building intelligent, real-world solutions.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 hover:opacity-90 text-white transition-all transform hover:scale-105 shadow-lg shadow-purple-500/40"
                onClick={() => document.getElementById("projects")?.scrollIntoView()}
              >
                View Projects
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 transition-all transform hover:scale-105"
                onClick={() => document.getElementById("contact")?.scrollIntoView()}
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right content - Profile Image */}
          <div
            className="w-full md:w-2/5 flex justify-center md:justify-end animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative group w-52 h-52 md:w-64 md:h-64">
              {/* Glowing gradient ring */}
              <div className="absolute inset-0 rounded-full p-[4px] bg-gradient-to-tr from-purple-500 via-pink-500 to-red-500 opacity-90 group-hover:opacity-100 transition-all animate-pulse">
                <div className="w-full h-full rounded-full bg-white"></div>
              </div>

              {/* Avatar */}
              <Avatar className="absolute inset-0 w-full h-full rounded-full overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.8)] transform transition-transform group-hover:scale-105">
                <AvatarImage
                  src={profilePic}  // ✅ Now using the imported image
                  alt="Profile"
                  className="object-cover rounded-full"
                />
                <AvatarFallback>SS</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a
          href="#about"
          className="flex flex-col items-center text-gray-300 hover:text-white transition-colors"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
