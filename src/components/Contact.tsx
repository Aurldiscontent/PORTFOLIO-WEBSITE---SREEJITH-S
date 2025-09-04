import { useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/example@domain.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });
      
      if (response.ok) {
        toast({
          title: "Message sent successfully!",
          description: "Thanks for reaching out. I'll get back to you soon.",
          variant: "default",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
      console.error("Error sending form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = {
    email: "sreejithpro2025@gmail.com",
    phone: "+91 7619244818",
    location: "Bangalore, Karnataka, India",
    whatsapp: "+91 7619244818"
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${contactInfo.email}`;
  };

  const handleWhatsAppClick = () => {
    window.location.href = `https://wa.me/${contactInfo.whatsapp.replace(/\+|\s/g, '')}`;
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${contactInfo.phone}`;
  };

  return (
    <section id="contact" className="bg-dark py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Get In Touch</h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out to me.
            I'm always open to discussing new opportunities and ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="glass-card p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center mr-4 cursor-pointer hover:bg-purple/30 transition-colors" onClick={handleEmailClick}>
                    <Mail className="text-purple" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Email</h4>
                    <a href={`mailto:${contactInfo.email}`} className="text-gray-300 hover:text-purple transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center cursor-pointer hover:bg-purple/30 transition-colors" onClick={handlePhoneClick}>
                    <Phone className="text-purple" size={20} />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center cursor-pointer hover:bg-purple/30 transition-colors" onClick={handleWhatsAppClick}>
                    <MessageSquare className="text-purple" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Phone / WhatsApp</h4>
                    <a href={`tel:${contactInfo.phone}`} className="text-gray-300 hover:text-purple transition-colors">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center mr-4">
                    <MapPin className="text-purple" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Location</h4>
                    <p className="text-gray-300">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mt-12 mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center hover:bg-purple/40 transition-colors"
                >
                  <Linkedin className="text-purple" size={20} />
                </a>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center hover:bg-purple/40 transition-colors"
                >
                  <Github className="text-purple" size={20} />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-purple/20 flex items-center justify-center hover:bg-purple/40 transition-colors"
                >
                  <Twitter className="text-purple" size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="bg-dark-light border-gray-700 focus:border-purple focus:ring-purple/50"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                  Your Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="bg-dark-light border-gray-700 focus:border-purple focus:ring-purple/50"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                  required
                  className="bg-dark-light border-gray-700 focus:border-purple focus:ring-purple/50"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows={5}
                  required
                  className="bg-dark-light border-gray-700 focus:border-purple focus:ring-purple/50"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-purple hover:bg-purple-light flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <Send size={18} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
