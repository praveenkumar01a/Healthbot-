import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Heart } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Heart className="h-8 w-8 text-primary" />
            </div>
          </div>
          
          <h1 className="mb-4 text-6xl font-bold text-foreground">404</h1>
          <h2 className="mb-4 text-2xl font-semibold text-foreground">Page Not Found</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            The health information you're looking for isn't available at this location. 
            Let's get you back to getting the care you need.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button variant="hero" size="lg">
                <Home className="h-5 w-5 mr-2" />
                Return Home
              </Button>
            </Link>
            
            <Link to="/chat">
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5 mr-2" />
                Start Health Chat
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 pt-6 border-t border-card-border">
            <p className="text-sm text-muted-foreground">
              Need immediate help? Call Emergency: <a href="tel:108" className="text-emergency font-semibold hover:underline">108</a>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
