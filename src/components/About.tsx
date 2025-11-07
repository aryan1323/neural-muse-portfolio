import { Card } from "@/components/ui/card";
import { Brain, Code, Lightbulb } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Brain,
      title: "AI & ML Expertise",
      description: "Deep knowledge in Machine Learning, Deep Learning, and Generative AI"
    },
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Experience in web and mobile app development with modern tech stacks"
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Passionate about creating innovative solutions to real-world challenges"
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Motivated Data Science and AI professional with a passion for building intelligent systems
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {highlights.map((item, index) => (
            <Card 
              key={index} 
              className="p-6 bg-card border-border hover:border-primary transition-smooth shadow-card hover:shadow-glow group"
            >
              <div className="mb-4">
                <item.icon className="w-12 h-12 text-primary group-hover:scale-110 transition-smooth" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-card border-border shadow-card">
          <p className="text-lg leading-relaxed text-foreground">
            I'm a passionate Data Science and AI engineer with a solid foundation in Python, Machine Learning, 
            Deep Learning, and Generative AI. My expertise spans across NLP, Computer Vision, and data-driven 
            problem-solving. I've developed impactful projects ranging from cybersecurity tools to health 
            prediction models, consistently achieving high accuracy rates. With hands-on experience in full-stack 
            development and a drive for innovation, I'm committed to creating solutions that make a real difference.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default About;
