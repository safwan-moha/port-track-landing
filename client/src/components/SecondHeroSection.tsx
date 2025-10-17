import { Button } from "@/components/ui/button";

export default function SecondHeroSection() {
  const handleGetStartedClick = () => {
    console.log('Get started clicked');
  };

  return (
    <div className="bg-background py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              <span data-testid="text-second-hero-title">
                Powerful Analytics<br />
                Simplified
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              <span data-testid="text-second-hero-description">
                Our advanced analytics engine transforms your investment data into actionable insights, 
                helping you make smarter financial decisions with confidence.
              </span>
            </p>
            
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground px-8"
              onClick={handleGetStartedClick}
              data-testid="button-get-started-second"
            >
              Get Started Today
            </Button>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div 
                className="w-80 h-80 bg-primary/25 rounded-full flex items-center justify-center"
                data-testid="img-second-hero"
              >
                <div className="w-64 h-64 bg-primary/40 rounded-full flex items-center justify-center">
                  <div className="w-48 h-48 bg-primary/60 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    Analytics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}