import { Card } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Bachelor's of Technology",
      institution: "MVSR Engineering College",
      location: "Hyderabad, India",
      period: "2021 – 2025"
    },
    {
      degree: "Intermediate MPC",
      institution: "Sri Chaitanya",
      location: "Hyderabad, India",
      period: "2019 – 2021"
    },
    {
      degree: "High School",
      institution: "Sri Chaitanya E Techno",
      location: "Hyderabad, India",
      period: "2018 – 2019"
    }
  ];

  const certificates = [
    "Google Android Developer",
    "Cyber Security Virtual Internship",
    "Full Stack Developer"
  ];

  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-b from-ai-darker to-ai-dark">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Education & <span className="text-gradient">Certificates</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Academic background and professional certifications
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary transition-smooth shadow-card"
                >
                  <h4 className="text-xl font-semibold text-primary mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-foreground font-medium mb-1">{edu.institution}</p>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{edu.location}</span>
                    <span>{edu.period}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Certificates */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              Certificates
            </h3>
            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary transition-smooth shadow-card hover:shadow-glow group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-smooth">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-lg font-medium">{cert}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Accomplishments */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4">Key Accomplishments</h4>
              <Card className="p-6 bg-card border-border shadow-card">
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Organized MPL Inter-college Cricket Tournament</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Management team of AIMERS Society</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Led team of 20 members in organizing events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Active Kaggle Competitions participant</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
