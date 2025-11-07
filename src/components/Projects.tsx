import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Fetus Health Prediction",
      description: "ML model predicting fetal health based on CTR scanning data, classifying into Normal, Suspect, and Pathological categories with 93% accuracy on 2127 values.",
      tags: ["Machine Learning", "Python", "Scikit-Learn", "Pandas", "Jupyter"],
      achievement: "93% Model Accuracy"
    },
    {
      title: "Bug Finder",
      description: "Vulnerability scanning tool identifying security issues like SQL Injection, Nmap, Nikto, and Brute Force attacks in websites and ports.",
      tags: ["Python", "Cybersecurity", "Nmap", "Nikto", "SQL Injection"],
      achievement: "70% Security Analysis Improvement"
    },
    {
      title: "Connector",
      description: "Web application enabling direct connections between manufacturers and customers, facilitating direct sales and improving supply chain efficiency.",
      tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
      achievement: "Full E-commerce Solution"
    },
    {
      title: "FinTrack",
      description: "Mobile application for efficient expense tracking and management, providing detailed insights into spending patterns by month end.",
      tags: ["Android Studio", "Java/Kotlin", "SQLite", "Room Database"],
      achievement: "Complete Mobile Solution"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Real-world applications demonstrating expertise across AI, Security, and Development
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-smooth shadow-card hover:shadow-glow group"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
                {project.achievement && (
                  <Badge className="bg-primary/20 text-primary border-primary/50 mb-3">
                    {project.achievement}
                  </Badge>
                )}
              </div>
              
              <p className="text-muted-foreground mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <Badge 
                    key={tagIndex}
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-smooth text-sm">
                  <Github className="w-4 h-4" />
                  Code
                </button>
                <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-smooth text-sm">
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
