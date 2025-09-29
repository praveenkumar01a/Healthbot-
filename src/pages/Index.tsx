import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-healthcare.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  MessageSquare, 
  Mic, 
  Globe, 
  Shield, 
  Clock,
  Phone,
  ArrowRight,
  CheckCircle,
  Stethoscope,
  Users,
  AlertTriangle
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "AI Health Assistant",
      description: "Get instant answers to your health questions with our intelligent chatbot"
    },
    {
      icon: Mic,
      title: "Voice Support",
      description: "Speak your questions in English or Odia and listen to responses"
    },
    {
      icon: Globe,
      title: "Multilingual",
      description: "Available in English and Odia (ଓଡ଼ିଆ) for better accessibility"
    },
    {
      icon: Shield,
      title: "Medically Verified",
      description: "All information sourced from WHO, ICMR, and health authorities"
    },
    {
      icon: Clock,
      title: "24/7 Available",
      description: "Get health guidance anytime, anywhere, at your convenience"
    },
    {
      icon: Phone,
      title: "Emergency Support",
      description: "Quick access to emergency contacts and nearest health centers"
    }
  ];

  const healthTopics = [
    "Disease Prevention & Symptoms",
    "Maternal & Child Health",
    "Vector-borne Diseases (Malaria, Dengue)",
    "Water-borne Diseases (Cholera, Typhoid)",
    "Vaccination & Immunization",
    "Emergency Health Guidance"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Healthcare professionals and patients using digital health technology"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/80 to-secondary/20"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mx-auto max-w-4xl">
            <div className="flex justify-center mb-8">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-secondary shadow-lg">
                <Heart className="h-10 w-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Your Trusted Health
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Companion</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Get reliable health information, symptom guidance, and emergency support 
              in both English and Odia. Always available when you need it most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/chat">
                <Button variant="hero" size="xl">
                  <MessageSquare className="h-6 w-6 mr-3" />
                  Start Health Chat
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              
              <Link to="/about">
                <Button variant="outline" size="xl">
                  Learn More
                </Button>
              </Link>
            </div>
            
            {/* Quick Emergency Access */}
            <div className="grid gap-4 md:grid-cols-3 max-w-2xl mx-auto">
              <Button variant="emergency" className="h-16 flex-col space-y-1">
                <Phone className="h-5 w-5" />
                <div className="text-center">
                  <div className="font-bold">Emergency: 108</div>
                  <div className="text-xs opacity-90">National Ambulance</div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-16 flex-col space-y-1 border-primary/30 hover:bg-primary/5">
                <Phone className="h-5 w-5 text-primary" />
                <div className="text-center">
                  <div className="font-bold text-primary">Health Help: 104</div>
                  <div className="text-xs text-muted-foreground">Medical Guidance</div>
                </div>
              </Button>
              
              <Link to="/contact">
                <Button variant="outline" className="h-16 w-full flex-col space-y-1 border-secondary/30 hover:bg-secondary/5">
                  <Stethoscope className="h-5 w-5 text-secondary" />
                  <div className="text-center">
                    <div className="font-bold text-secondary">Find Health Centers</div>
                    <div className="text-xs text-muted-foreground">Locate Nearby PHCs</div>
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose HealthBot?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed for everyone, especially those with limited digital experience. 
              Simple, accessible, and reliable health guidance.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-card-border hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Health Topics Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Health Coverage
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get guidance on a wide range of health topics, from disease prevention 
              to emergency care, all backed by medical authorities.
            </p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {healthTopics.map((topic, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-accent/50 rounded-lg border border-card-border">
                <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                <span className="text-foreground font-medium">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Information */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-warning/5 to-emergency/5">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-warning/30">
            <CardHeader>
              <div className="flex items-center justify-center space-x-3 mb-4">
                <AlertTriangle className="h-8 w-8 text-warning" />
                <CardTitle className="text-2xl">Important Safety Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-lg text-muted-foreground">
                HealthBot provides educational health information only. It is not a substitute for 
                professional medical advice, diagnosis, or treatment.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2 text-left">
                <div className="p-4 bg-emergency/10 rounded-lg border border-emergency/20">
                  <h4 className="font-semibold text-emergency mb-2">Medical Emergencies</h4>
                  <p className="text-sm text-muted-foreground">
                    For serious symptoms or emergencies, immediately call 108 or visit your nearest hospital. 
                    Don't delay emergency care.
                  </p>
                </div>
                
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-primary mb-2">Professional Consultation</h4>
                  <p className="text-sm text-muted-foreground">
                    Always consult qualified healthcare providers for medical decisions, 
                    treatment plans, and medication guidance.
                  </p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                All health information is sourced from WHO, ICMR, and other trusted medical authorities.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who trust HealthBot for reliable health guidance. 
              Available in your language, accessible on any device.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/chat">
                <Button variant="hero" size="xl">
                  <Heart className="h-6 w-6 mr-3" />
                  Start Your Health Journey
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              
              <Link to="/about">
                <Button variant="outline" size="xl">
                  <Users className="h-6 w-6 mr-3" />
                  Learn About HealthBot
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
