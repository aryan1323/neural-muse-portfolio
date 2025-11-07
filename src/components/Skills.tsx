import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      category: "Machine Learning & AI",
      skills: ["Machine Learning", "Deep Learning", "Generative AI", "NLP", "Computer Vision", "Scikit-Learn", "TensorFlow", "PyTorch"]
    },
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "C", "JavaScript", "SQL"]
    },
    {
      category: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB", "React"]
    },
    {
      category: "Tools & Technologies",
      skills: ["Git", "Docker", "VS Code", "Jupyter", "Android Studio", "Pandas", "NumPy"]
    },
    {
      category: "Cybersecurity",
      skills: ["Nmap", "Nikto", "Vega", "SQL Injection Detection", "Vulnerability Scanning"]
    },
    {
      category: "Soft Skills",
      skills: ["Team Work", "Leadership", "Communication", "Problem Solving", "Collaboration"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-ai-dark to-ai-darker">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          A comprehensive toolkit for building intelligent solutions
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-smooth shadow-card hover:shadow-glow"
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
