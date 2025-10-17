import { Button } from "@/components/ui/button";
import TrustBadge from "./TrustBadge";
import heroImage from "@assets/generated_images/Sky_and_field_landscape_cfeb82a3.png";

export default function HeroSection() {
  const handleSignupClick = () => {
    console.log('Sign up for free clicked');
  };

  return (
    <div className="bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <TrustBadge />
        
        <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
          <span data-testid="text-hero-title">
            Turn Complex Data Into<br />
            Simple Next Steps
          </span>
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          <span data-testid="text-hero-subtitle">
            Track all your investments in one place with award-winning<br />
            performance, dividend insights, and tax reporting.
          </span>
        </p>
        
        <Button 
          size="lg"
          className="bg-primary text-primary-foreground px-8 py-3 text-base font-medium mb-12"
          onClick={handleSignupClick}
          data-testid="button-signup-hero"
        >
          Sign up for free
        </Button>
        
        {/* Hero Image */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <img 
            src={heroImage}
            alt="Peaceful landscape with sky and field representing growth and stability"
            className="w-full h-96 object-cover"
            data-testid="img-hero"
          />
          <div className="absolute top-4 left-4 text-xs text-white/80 font-medium">
            FEATURE PREVIEW
          </div>
        </div>
      </div>
    </div>
  );
}