import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "srinishreddy3@gmail.com",
      link: "mailto:srinishreddy3@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9949971251",
      link: "tel:+919949971251"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Let's collaborate on your next AI or ML project
        </p>

        <Card className="p-8 bg-card border-border shadow-card">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="flex flex-col items-center text-center p-4 rounded-lg bg-secondary hover:bg-primary/10 transition-smooth"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-foreground hover:text-primary transition-smooth font-medium"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-foreground font-medium">{info.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow transition-smooth"
              onClick={() => window.location.href = 'mailto:srinishreddy3@gmail.com'}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 transition-smooth"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 transition-smooth"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground">
          <p>© 2024 Srinish Reddy. Built with passion for AI and innovation.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
