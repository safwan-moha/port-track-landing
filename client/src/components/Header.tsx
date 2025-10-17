import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {

  const gotoWebApp = () => {
    window.location.href = "https://port-track-nu.vercel.app/login";
  }

  return (
    <header className="bg-card border-b border-card-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-foreground">BuyVestor</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#home" 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-home"
            >
              Home
            </a>
            <a 
              href="#features" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-features"
            >
              Features
            </a>
            <a 
              href="#about" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-business"
            >
              For Business
            </a>
            <a 
              href="#pricing" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-pricing"
            >
              Pricing
            </a>
            <a 
              href="#blog" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-blog"
            >
              Blog
            </a>
            <a 
              href="#faq" 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-help"
            >
              Help
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-login"
              onClick={gotoWebApp}
            >
              Log in
            </Button>
            <Button 
              className="bg-primary text-primary-foreground"
              data-testid="button-signup"
              onClick={gotoWebApp}
            >
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}