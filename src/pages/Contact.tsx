import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail,
  AlertTriangle,
  Navigation,
  Building2,
  Stethoscope,
  Users,
  Search
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: ''
  });
  const [searchLocation, setSearchLocation] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Form submitted successfully",
      description: "We'll get back to you within 24 hours."
    });
    setFormData({ name: '', email: '', phone: '', location: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const searchHealthCenters = () => {
    toast({
      title: "Searching health centers",
      description: `Finding facilities near ${searchLocation || 'your location'}...`
    });
  };

  const emergencyContacts = [
    {
      title: "National Ambulance Service",
      number: "108",
      description: "24/7 Emergency ambulance service across India",
      type: "emergency"
    },
    {
      title: "National Health Helpline",
      number: "104",
      description: "Free health advisory and medical guidance",
      type: "helpline"
    },
    {
      title: "Women & Child Helpline",
      number: "1091",
      description: "Support for women and children in distress",
      type: "support"
    },
    {
      title: "COVID-19 Helpline",
      number: "1075",
      description: "COVID-19 related queries and support",
      type: "covid"
    }
  ];

  const nearbyHealthFacilities = [
    {
      name: "Primary Health Center - Bhubaneswar",
      type: "PHC",
      address: "Near KIIT University, Patia, Bhubaneswar, Odisha",
      phone: "+91-674-XXXX-XXX",
      hours: "24/7",
      services: ["Emergency Care", "General Medicine", "Maternal Health", "Vaccination"]
    },
    {
      name: "Community Health Center - Cuttack",
      type: "CHC",
      address: "Badambadi, Cuttack, Odisha",
      phone: "+91-671-XXXX-XXX",
      hours: "6:00 AM - 10:00 PM",
      services: ["Specialist Care", "Laboratory", "Pharmacy", "Emergency"]
    },
    {
      name: "District Hospital - Puri",
      type: "District Hospital",
      address: "Hospital Road, Puri, Odisha",
      phone: "+91-675X-XXX-XXX",
      hours: "24/7",
      services: ["All Medical Services", "Surgery", "ICU", "Emergency"]
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Contact & Health Centers</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find nearby health facilities, emergency contacts, and get in touch with our support team
          </p>
        </div>

        {/* Emergency Contacts */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <AlertTriangle className="h-6 w-6 text-emergency" />
            <h2 className="text-2xl font-bold text-foreground">Emergency & Health Helplines</h2>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className={`border-card-border hover:shadow-lg transition-shadow ${
                contact.type === 'emergency' ? 'border-emergency/30 bg-emergency/5' : ''
              }`}>
                <CardContent className="p-4 text-center">
                  <Phone className={`h-8 w-8 mx-auto mb-3 ${
                    contact.type === 'emergency' ? 'text-emergency' : 'text-primary'
                  }`} />
                  <h3 className="font-bold text-lg text-foreground mb-2">{contact.number}</h3>
                  <p className="font-medium text-sm text-foreground mb-1">{contact.title}</p>
                  <p className="text-xs text-muted-foreground">{contact.description}</p>
                  <Button 
                    className="w-full mt-3" 
                    variant={contact.type === 'emergency' ? 'destructive' : 'default'}
                    size="sm"
                    onClick={() => window.open(`tel:${contact.number}`, '_self')}
                  >
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Health Center Locator */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <MapPin className="h-6 w-6 text-secondary" />
            <h2 className="text-2xl font-bold text-foreground">Find Nearby Health Centers</h2>
          </div>
          
          <Card className="border-card-border mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="location-search">Enter your location</Label>
                  <Input
                    id="location-search"
                    placeholder="City, District, or PIN code"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={searchHealthCenters} className="w-full md:w-auto">
                    <Search className="h-4 w-4 mr-2" />
                    Search Centers
                  </Button>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setSearchLocation('Bhubaneswar')}>
                  <Navigation className="h-4 w-4 mr-1" />
                  Use Current Location
                </Button>
                {['Bhubaneswar', 'Cuttack', 'Puri', 'Berhampur'].map((city) => (
                  <Button 
                    key={city}
                    variant="ghost" 
                    size="sm"
                    onClick={() => setSearchLocation(city)}
                  >
                    {city}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Health Facilities List */}
          <div className="grid gap-4">
            {nearbyHealthFacilities.map((facility, index) => (
              <Card key={index} className="border-card-border">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Building2 className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">{facility.name}</h3>
                        <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                          {facility.type}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{facility.address}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Open: {facility.hours}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Stethoscope className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            {facility.services.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2 mt-4 lg:mt-0 lg:ml-6">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`tel:${facility.phone}`, '_self')}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`https://maps.google.com/?q=${facility.address}`, '_blank')}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        Directions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Get in Touch</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="location">Your Location</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="City, District"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                  />
                </div>
                
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Support Information */}
          <div className="space-y-6">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Support Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Response Time</h4>
                  <p className="text-muted-foreground text-sm">
                    We typically respond to inquiries within 24 hours during business days.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Languages Supported</h4>
                  <p className="text-muted-foreground text-sm">
                    English and Odia (ଓଡ଼ିଆ). You can write to us in either language.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">What We Can Help With</h4>
                  <ul className="text-muted-foreground text-sm space-y-1">
                    <li>• Technical support with the chatbot</li>
                    <li>• Feedback and suggestions</li>
                    <li>• Health center information updates</li>
                    <li>• Partnership inquiries</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-warning bg-warning/5">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Important Note</h4>
                    <p className="text-muted-foreground text-sm">
                      This contact form is for general inquiries only. For medical emergencies, 
                      please call 108 immediately or visit your nearest health facility.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;