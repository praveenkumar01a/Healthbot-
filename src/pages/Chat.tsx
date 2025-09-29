import { useState, useRef, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Languages,
  AlertTriangle,
  Phone,
  MapPin
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  language?: 'en' | 'or';
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your health assistant. You can ask me about symptoms, prevention tips, or health guidance. How can I help you today?',
      timestamp: new Date(),
      language: 'en'
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'or'>('en');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
      language: currentLanguage
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate bot response (replace with actual API call)
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: `Thank you for your question about "${input}". Based on medical guidelines, here's what I can tell you: [This would be the actual AI response with health information]. 

For serious symptoms, please consult a healthcare professional immediately.

*Sources: WHO, ICMR Health Guidelines*`,
        timestamp: new Date(),
        language: currentLanguage
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
      // Stop speech recognition
      toast({
        title: "Voice input stopped",
        description: "Microphone is now off"
      });
    } else {
      setIsListening(true);
      // Start speech recognition
      toast({
        title: "Voice input started",
        description: "Speak your health question"
      });
      
      // Simulate voice input completion after 3 seconds
      setTimeout(() => {
        setIsListening(false);
        setInput("I have a fever and headache");
      }, 3000);
    }
  };

  const toggleTextToSpeech = () => {
    setIsSpeaking(!isSpeaking);
    toast({
      title: isSpeaking ? "Speech disabled" : "Speech enabled",
      description: isSpeaking ? "Bot responses will not be read aloud" : "Bot responses will be read aloud"
    });
  };

  const showEmergencyHelp = () => {
    const emergencyMessage: Message = {
      id: Date.now().toString(),
      type: 'bot',
      content: `🚨 EMERGENCY DETECTED 🚨

If you're experiencing severe symptoms, please:

1. Call 108 (National Ambulance Service) immediately
2. Call 104 (Health Helpline) for guidance
3. Visit your nearest Primary Health Center (PHC)

Your safety is the priority. Don't delay emergency care!`,
      timestamp: new Date(),
      language: currentLanguage
    };
    
    setMessages(prev => [...prev, emergencyMessage]);
  };

  const emergencyFAQs = [
    "What are dengue symptoms?",
    "When to seek immediate medical help?",
    "Signs of dehydration in children",
    "Malaria prevention tips",
    "COVID-19 symptoms checklist"
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Chat Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Health Chat Assistant</h1>
            <p className="text-muted-foreground">Get reliable health information and guidance</p>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'or' : 'en')}
            >
              <Languages className="h-4 w-4 mr-2" />
              {currentLanguage === 'en' ? 'English' : 'ଓଡ଼ିଆ'}
            </Button>
            
            {/* Text-to-Speech Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTextToSpeech}
            >
              {isSpeaking ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>

            {/* Emergency Button */}
            <Button
              variant="destructive"
              size="sm"
              onClick={showEmergencyHelp}
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Emergency
            </Button>
          </div>
        </div>

        {/* Emergency Actions */}
        <div className="grid gap-2 md:grid-cols-3 mb-6">
          <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
            <Phone className="h-4 w-4 text-emergency" />
            <div className="text-left">
              <div className="font-semibold text-emergency">Emergency: 108</div>
              <div className="text-xs text-muted-foreground">National Ambulance</div>
            </div>
          </Button>
          
          <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
            <Phone className="h-4 w-4 text-primary" />
            <div className="text-left">
              <div className="font-semibold text-primary">Health Help: 104</div>
              <div className="text-xs text-muted-foreground">Medical Guidance</div>
            </div>
          </Button>
          
          <Button variant="outline" className="flex items-center justify-center space-x-2 h-12">
            <MapPin className="h-4 w-4 text-secondary" />
            <div className="text-left">
              <div className="font-semibold text-secondary">Find PHC</div>
              <div className="text-xs text-muted-foreground">Nearest Health Center</div>
            </div>
          </Button>
        </div>

        {/* FAQ Quick Actions */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick Health Questions:</h3>
          <div className="flex flex-wrap gap-2">
            {emergencyFAQs.map((faq, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setInput(faq)}
                className="text-xs"
              >
                {faq}
              </Button>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <Card className="h-96 overflow-y-auto p-4 mb-4 bg-chat-background">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-chat-user text-chat-user-foreground'
                      : 'bg-chat-bot text-chat-bot-foreground border border-card-border'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-2xl bg-chat-bot border border-card-border">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Chat Input */}
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={currentLanguage === 'en' ? "Ask about your health symptoms..." : "ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ପଚାରନ୍ତୁ..."}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="pr-12"
            />
            <Button
              variant="ghost"
              size="sm"
              className={`absolute right-1 top-1/2 transform -translate-y-1/2 ${
                isListening ? 'text-emergency' : 'text-muted-foreground'
              }`}
              onClick={toggleVoiceInput}
            >
              {isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </Button>
          </div>
          
          <Button onClick={handleSendMessage} disabled={!input.trim() || isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-3">
          This is an AI assistant for health guidance only. Always consult healthcare professionals for medical decisions.
        </p>
      </div>
    </Layout>
  );
};

export default Chat;