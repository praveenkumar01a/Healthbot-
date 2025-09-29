import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Globe, 
  Users, 
  BookOpen, 
  CheckCircle,
  AlertTriangle,
  Heart,
  Stethoscope,
  Microscope,
  Phone
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const features = [
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Available in English and Odia (ଓଡ଼ିଆ) with voice input and output capabilities."
    },
    {
      icon: Shield,
      title: "Medically Verified",
      description: "All information is sourced from WHO, ICMR, and state health department guidelines."
    },
    {
      icon: Users,
      title: "Accessible Design",
      description: "Built for low digital literacy users with simple interface and large touch targets."
    },
    {
      icon: BookOpen,
      title: "Comprehensive Health Info",
      description: "Covers disease prevention, symptoms recognition, and when to seek medical care."
    }
  ];

  const healthTopics = [
    {
      icon: Heart,
      title: "Maternal & Child Health",
      topics: ["Immunization schedules", "Nutrition guidance", "Prenatal care", "Child development"]
    },
    {
      icon: Stethoscope,
      title: "Vector-borne Diseases",
      topics: ["Malaria prevention", "Dengue symptoms", "Chikungunya care", "Vector control"]
    },
    {
      icon: Microscope,
      title: "Water-borne Diseases",
      topics: ["Cholera prevention", "Typhoid symptoms", "Water safety", "Hygiene practices"]
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">About HealthBot</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted AI-powered health companion, providing reliable medical information and guidance 
            in multiple languages, designed specifically for public health awareness and education.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-12 border-card-border">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-center text-muted-foreground leading-relaxed">
              To democratize access to reliable health information by providing an easy-to-use, 
              multilingual chatbot that helps people understand symptoms, learn prevention methods, 
              and know when to seek professional medical care. We bridge the gap between communities 
              and healthcare knowledge, especially in rural and underserved areas.
            </p>
          </CardContent>
        </Card>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-card-border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Health Topics Covered */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Health Topics We Cover</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {healthTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <Card key={index} className="border-card-border">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                        <Icon className="h-6 w-6 text-secondary" />
                      </div>
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {topic.topics.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Safety & Limitations */}
        <Card className="mb-12 border-warning bg-warning/5">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-warning" />
              <CardTitle className="text-xl">Important Safety Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Medical Disclaimer</h4>
              <p className="text-muted-foreground">
                HealthBot is designed for educational and informational purposes only. It is not a substitute 
                for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified 
                healthcare providers with any questions regarding medical conditions.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-2">Emergency Situations</h4>
              <p className="text-muted-foreground">
                For medical emergencies, immediately call 108 (National Ambulance Service) or visit your 
                nearest healthcare facility. Do not rely on this chatbot for emergency medical situations.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">When to Seek Professional Care</h4>
              <p className="text-muted-foreground">
                Always consult healthcare professionals for persistent symptoms, medication questions, 
                diagnosis confirmation, or treatment decisions. HealthBot will guide you when professional 
                care is recommended.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Trusted Sources */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Our Trusted Medical Sources</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "World Health Organization (WHO)", url: "https://www.who.int" },
              { name: "Indian Council of Medical Research (ICMR)", url: "https://www.icmr.gov.in" },
              { name: "Ministry of Health & Family Welfare", url: "https://mohfw.gov.in" },
              { name: "National Health Mission", url: "https://nhm.gov.in" }
            ].map((source, index) => (
              <Card key={index} className="border-card-border text-center">
                <CardContent className="p-4">
                  <p className="font-medium text-foreground">{source.name}</p>
                  <a 
                    href={source.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-primary-hover transition-colors"
                  >
                    Visit Website
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Get Health Guidance?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Start chatting with HealthBot now to get reliable health information, 
                learn about disease prevention, and know when to seek medical care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/chat">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-primary-hover">
                    <Heart className="h-5 w-5 mr-2" />
                    Start Health Chat
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    <Phone className="h-5 w-5 mr-2" />
                    Find Health Centers
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default About;