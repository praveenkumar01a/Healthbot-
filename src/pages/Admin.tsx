import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3,
  MessageSquare,
  Users,
  AlertTriangle,
  Settings,
  Database,
  FileText,
  Trash2,
  Edit,
  Plus,
  Download,
  Upload,
  Eye,
  TrendingUp,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Admin = () => {
  const [selectedFAQ, setSelectedFAQ] = useState<number | null>(null);
  const [newFAQ, setNewFAQ] = useState({ question: '', answer: '', category: '', language: 'en' });
  const { toast } = useToast();

  // Mock data - replace with real API calls
  const analytics = {
    totalQueries: 1247,
    activeUsers: 89,
    emergencyEscalations: 12,
    fallbackRate: 8.3
  };

  const recentQueries = [
    { id: 1, query: "What are dengue symptoms?", language: "en", timestamp: "2024-01-15 14:30", escalated: false },
    { id: 2, query: "ମୋର ଜ୍ୱର ଅଛି, କଣ କରିବି?", language: "or", timestamp: "2024-01-15 14:25", escalated: true },
    { id: 3, query: "Malaria prevention tips", language: "en", timestamp: "2024-01-15 14:20", escalated: false },
    { id: 4, query: "Child vaccination schedule", language: "en", timestamp: "2024-01-15 14:15", escalated: false },
  ];

  const faqDatabase = [
    {
      id: 1,
      question: "What are the symptoms of dengue fever?",
      answer: "Common dengue symptoms include high fever, severe headache, eye pain, muscle aches, nausea, and skin rash. Seek immediate medical attention if you experience severe abdominal pain, persistent vomiting, or difficulty breathing.",
      category: "Vector-borne Diseases",
      language: "en",
      verified: true,
      lastUpdated: "2024-01-10"
    },
    {
      id: 2,
      question: "How to prevent malaria?",
      answer: "Prevent malaria by using mosquito nets, applying repellent, wearing long sleeves, and eliminating standing water around your home. Take prescribed antimalarial medication when traveling to endemic areas.",
      category: "Vector-borne Diseases", 
      language: "en",
      verified: true,
      lastUpdated: "2024-01-08"
    },
    {
      id: 3,
      question: "ଶିଶୁଙ୍କ ପାଇଁ ଟିକାକରଣ କେତେବେଳେ ଦେବା ଉଚିତ?",
      answer: "ଜନ୍ମର ପ୍ରଥମ ୨୪ ଘଣ୍ଟା ମଧ୍ୟରେ BCG ଏବଂ ପୋଲିଓ ଟିକା ଦିଅନ୍ତୁ। ଏହା ପରେ ନିର୍ଦ୍ଦିଷ୍ଟ ସମୟ ଅନୁସାରେ ଅନ୍ୟ ଟିକା ଦିଅନ୍ତୁ। ସଠିକ୍ ସୂଚୀ ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ କର୍ମୀଙ୍କ ସହିତ କଥା ହୁଅନ୍ତୁ।",
      category: "Maternal & Child Health",
      language: "or",
      verified: true,
      lastUpdated: "2024-01-05"
    }
  ];

  const handleAddFAQ = () => {
    if (!newFAQ.question || !newFAQ.answer) {
      toast({
        title: "Error",
        description: "Please fill in both question and answer fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "FAQ Added",
      description: "New FAQ has been added to the database"
    });
    
    setNewFAQ({ question: '', answer: '', category: '', language: 'en' });
  };

  const handleDeleteFAQ = (id: number) => {
    toast({
      title: "FAQ Deleted",
      description: "FAQ has been removed from the database"
    });
  };

  const exportAnalytics = () => {
    toast({
      title: "Exporting Data",
      description: "Analytics report will be downloaded shortly"
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage HealthBot content, monitor usage, and view analytics</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full lg:w-auto lg:grid-cols-5">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="queries" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>Queries</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span>FAQ Management</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Content</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Analytics Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Total Queries</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-foreground">{analytics.totalQueries}</div>
                    <div className="flex items-center space-x-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+12% from last week</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-secondary" />
                    <span className="text-sm font-medium text-muted-foreground">Active Users</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-foreground">{analytics.activeUsers}</div>
                    <div className="flex items-center space-x-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span>+8% from last week</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-emergency" />
                    <span className="text-sm font-medium text-muted-foreground">Emergency Escalations</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-foreground">{analytics.emergencyEscalations}</div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Activity className="h-3 w-3" />
                      <span>Last 24 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-warning" />
                    <span className="text-sm font-medium text-muted-foreground">Fallback Rate</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-bold text-foreground">{analytics.fallbackRate}%</div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <span>Within acceptable range</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <Button onClick={exportAnalytics} className="h-16 flex-col space-y-2">
                    <Download className="h-5 w-5" />
                    <span>Export Analytics</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex-col space-y-2">
                    <Upload className="h-5 w-5" />
                    <span>Upload Content</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex-col space-y-2">
                    <Eye className="h-5 w-5" />
                    <span>View Reports</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Queries Tab */}
          <TabsContent value="queries" className="space-y-6">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Recent User Queries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentQueries.map((query) => (
                    <div key={query.id} className="flex items-center justify-between p-4 border border-card-border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{query.query}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                          <span>{query.timestamp}</span>
                          <Badge variant={query.language === 'or' ? 'secondary' : 'outline'}>
                            {query.language === 'or' ? 'Odia' : 'English'}
                          </Badge>
                          {query.escalated && (
                            <Badge variant="destructive">Escalated</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ Management Tab */}
          <TabsContent value="faq" className="space-y-6">
            {/* Add New FAQ */}
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Add New FAQ</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="faq-language">Language</Label>
                    <select 
                      className="w-full p-2 border border-input rounded-md"
                      value={newFAQ.language}
                      onChange={(e) => setNewFAQ(prev => ({ ...prev, language: e.target.value }))}
                    >
                      <option value="en">English</option>
                      <option value="or">Odia (ଓଡ଼ିଆ)</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="faq-category">Category</Label>
                    <Input
                      id="faq-category"
                      placeholder="e.g., Vector-borne Diseases"
                      value={newFAQ.category}
                      onChange={(e) => setNewFAQ(prev => ({ ...prev, category: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="faq-question">Question</Label>
                  <Input
                    id="faq-question"
                    placeholder="Enter the health question..."
                    value={newFAQ.question}
                    onChange={(e) => setNewFAQ(prev => ({ ...prev, question: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="faq-answer">Answer</Label>
                  <Textarea
                    id="faq-answer"
                    placeholder="Provide the medical answer with sources..."
                    rows={4}
                    value={newFAQ.answer}
                    onChange={(e) => setNewFAQ(prev => ({ ...prev, answer: e.target.value }))}
                  />
                </div>
                
                <Button onClick={handleAddFAQ}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add FAQ
                </Button>
              </CardContent>
            </Card>

            {/* FAQ Database */}
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>FAQ Database</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqDatabase.map((faq) => (
                    <div key={faq.id} className="p-4 border border-card-border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant={faq.language === 'or' ? 'secondary' : 'outline'}>
                              {faq.language === 'or' ? 'Odia' : 'English'}
                            </Badge>
                            <Badge variant="outline">{faq.category}</Badge>
                            {faq.verified && <Badge variant="default">Verified</Badge>}
                          </div>
                          <h4 className="font-semibold text-foreground mb-2">{faq.question}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{faq.answer}</p>
                          <p className="text-xs text-muted-foreground">Last updated: {faq.lastUpdated}</p>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteFAQ(faq.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Management Tab */}
          <TabsContent value="content" className="space-y-6">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Content Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 border border-card-border rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Knowledge Base</h4>
                      <p className="text-sm text-muted-foreground mb-4">Upload and manage medical documents</p>
                      <Button variant="outline" className="w-full">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Documents
                      </Button>
                    </div>
                    
                    <div className="p-4 border border-card-border rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Translations</h4>
                      <p className="text-sm text-muted-foreground mb-4">Manage multilingual content</p>
                      <Button variant="outline" className="w-full">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Translations
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-card-border rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Health Center Database</h4>
                    <p className="text-sm text-muted-foreground mb-4">Update health facility information</p>
                    <div className="flex space-x-2">
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Database
                      </Button>
                      <Button variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Import Updates
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">API Configuration</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label>AI Model Settings</Label>
                        <select className="w-full p-2 border border-input rounded-md">
                          <option>GPT-3.5 Turbo</option>
                          <option>GPT-4</option>
                          <option>Claude-3</option>
                        </select>
                      </div>
                      <div>
                        <Label>Response Language Detection</Label>
                        <select className="w-full p-2 border border-input rounded-md">
                          <option>Automatic</option>
                          <option>Manual Selection</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Emergency Escalation</h4>
                    <div className="space-y-2">
                      <Label>
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Auto-detect emergency symptoms
                      </Label>
                      <Label>
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Show nearest health centers
                      </Label>
                      <Label>
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Display emergency contacts
                      </Label>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Analytics & Privacy</h4>
                    <div className="space-y-2">
                      <Label>
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Collect usage analytics
                      </Label>
                      <Label>
                        <input type="checkbox" className="mr-2" />
                        Store conversation logs
                      </Label>
                      <Label>
                        <input type="checkbox" className="mr-2" defaultChecked />
                        Anonymous data only
                      </Label>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full">Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Admin;