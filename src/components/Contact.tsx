import { useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter } from "lucide-react";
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

  // ⚡️ Replace with your deployed Apps Script Web App URL
  const scriptURL = "https://script.google.com/macros/s/AKfycbx5PHt4jByQnpQq4yy6M_4lR1FI-G3X4v6MkEhqOGYhHFgXGP0DQrtycyfTk1mCrTDLFA/exec";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // ✅ Use FormData instead of JSON
      const form = new FormData();
      form.append("name", formData.name);
      form.append("email", formData.email);
      form.append("subject", formData.subject);
      form.append("message", formData.message);

      const response = await fetch(scriptURL, {
        method: "POST",
        body: form,
      });

      if (response.ok) {
        toast({
          title: "Message sent successfully!",
          description: "Your message has been stored in my Google Sheet.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive",
      });
      console.error("Error sending form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = {
    email: "sreejithsunitha2004@gmail.com",
    phone: "+91 9739068271",
    location: "Bangalore, Karnataka, India",
    whatsapp: "+91 9739068271"
  };

  return (
    <section 
      id="contact" 
      className="py-24 bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] text-gray-200"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Have a project in mind or want to collaborate? Reach out anytime — I’m always open to discussing new opportunities and ideas.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center mr-4 hover:bg-purple-600/30 transition-colors">
                  <Mail className="text-purple-400" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="text-gray-300 hover:text-purple-400 transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center mr-4 hover:bg-purple-600/30 transition-colors">
                  <Phone className="text-purple-400" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Phone / WhatsApp</h4>
                  <a href={`tel:${contactInfo.phone}`} className="text-gray-300 hover:text-purple-400 transition-colors">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center mr-4">
                  <MapPin className="text-purple-400" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Location</h4>
                  <p className="text-gray-300">{contactInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <h3 className="text-2xl font-bold mt-12 mb-6 text-white">Connect With Me</h3>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/sreejith-sreekumar-b02054299" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center hover:bg-purple-600/40 transition-colors">
                <Linkedin className="text-purple-400" size={20} />
              </a>
              <a href="https://github.com/Aurldiscontent" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center hover:bg-purple-600/40 transition-colors">
                <Github className="text-purple-400" size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center hover:bg-purple-600/40 transition-colors">
                <Twitter className="text-purple-400" size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
                <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required
                  className="bg-[#24243e]/60 border-gray-700 focus:border-purple-400 focus:ring-purple-500/50 text-gray-200" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Your Email</label>
                <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required
                  className="bg-[#24243e]/60 border-gray-700 focus:border-purple-400 focus:ring-purple-500/50 text-gray-200" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Project Collaboration" required
                  className="bg-[#24243e]/60 border-gray-700 focus:border-purple-400 focus:ring-purple-500/50 text-gray-200" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Your message here..." rows={5} required
                  className="bg-[#24243e]/60 border-gray-700 focus:border-purple-400 focus:ring-purple-500/50 text-gray-200" />
              </div>
              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center gap-2 text-white transition-colors" disabled={isSubmitting}>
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
