
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Sample blog posts
const blogPosts = [
  {
    id: 1,
    title: "The Future of Large Language Models in Enterprise Applications",
    excerpt: "Exploring how LLMs are transforming business operations and what to expect in the coming years.",
    date: "April 10, 2025",
    readTime: "8 min read",
    category: "AI",
    tags: ["LLM", "Enterprise AI", "Future Tech"],
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=500&h=300"
  },
  {
    id: 2,
    title: "Computer Vision Techniques for Real-time Object Detection",
    excerpt: "An overview of modern computer vision approaches for detecting objects in real-time video streams.",
    date: "March 28, 2025",
    readTime: "6 min read",
    category: "Computer Vision",
    tags: ["Object Detection", "Deep Learning", "YOLO"],
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=500&h=300"
  },
  {
    id: 3,
    title: "Building Robust NLP Pipelines: Lessons Learned",
    excerpt: "Practical insights from developing and deploying natural language processing systems at scale.",
    date: "March 15, 2025",
    readTime: "10 min read",
    category: "NLP",
    tags: ["Natural Language Processing", "ML Pipelines", "Best Practices"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=500&h=300"
  }
];

const Blog = () => {
  return (
    <section id="blog" className="bg-dark-light py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Blog</h2>
          <div className="w-20 h-1 bg-purple mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Sharing my thoughts and insights on AI, Machine Learning, and the latest tech trends.
            Coming soon with exciting content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div 
              key={post.id} 
              className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:translate-y-[-5px] hover:shadow-[0_10px_20px_-5px_rgba(139,92,246,0.3)]"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <Badge className="bg-purple/20 text-purple-light hover:bg-purple/30">
                    {post.category}
                  </Badge>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Clock size={14} className="mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-300 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar size={14} className="mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-purple hover:text-purple-light hover:bg-transparent"
                  >
                    <span className="mr-1">Read More</span>
                    <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            More articles are coming soon! Stay tuned for deep dives into ML algorithms, 
            AI applications, and practical guides.
          </p>
          <Button 
            variant="outline" 
            className="border-purple text-purple hover:bg-purple/10 transition-colors"
          >
            Subscribe for Updates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
