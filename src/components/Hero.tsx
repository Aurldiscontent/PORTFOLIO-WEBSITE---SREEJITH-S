
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative bg-dark overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple/5 via-transparent to-transparent z-0"></div>
      
      {/* Background patterns */}
      <div className="absolute top-20 right-0 w-1/3 h-1/3 bg-purple/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 left-10 w-1/4 h-1/4 bg-purple/10 rounded-full filter blur-3xl"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          {/* Left content */}
          <div className="w-full md:w-3/5 text-left space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-gradient">Hello, I'm an</span>
              <br />
              <span className="text-gradient-purple">Aspiring Data Scientist</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Specializing in Machine Learning, Deep Learning, NLP, and Computer Vision. 
              Passionate about extracting meaningful insights from data and building intelligent solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Button 
                variant="default" 
                size="lg" 
                className="bg-gradient-to-r from-purple to-purple-light hover:opacity-90 text-white transition-all transform hover:scale-105"
                onClick={() => document.getElementById('projects')?.scrollIntoView()}
              >
                View Projects
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/20 hover:bg-white/5 transition-all transform hover:scale-105"
                onClick={() => document.getElementById('contact')?.scrollIntoView()}
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right content - Profile Image */}
          <div className="w-full md:w-2/5 flex justify-center md:justify-end animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full">
              <Avatar className="w-full h-full border-4 border-purple/20 shadow-lg shadow-purple/20">
                <AvatarImage 
                  src="/lovable-uploads/0a5dc6bc-53b6-46e9-bdfc-dbfe5ac0dac9.png" 
                  alt="Profile" 
                  className="object-cover"
                />
                <AvatarFallback>SS</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 rounded-full bg-purple/10 blur-xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors">
          <span className="text-sm mb-2">Scroll Down</span>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
