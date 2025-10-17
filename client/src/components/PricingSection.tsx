import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: ["Basic portfolio tracking", "Up to 3 accounts", "Monthly reports"],
      popular: false
    },
    {
      name: "Starter", 
      price: "$7",
      period: "per month",
      features: ["Advanced analytics", "Unlimited accounts", "Real-time alerts", "Priority support"],
      popular: false
    },
    {
      name: "Professional",
      price: "$19", 
      period: "per month",
      features: ["Everything in Starter", "Tax optimization", "Custom reports", "API access"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$23",
      period: "per month", 
      features: ["Everything in Pro", "Team collaboration", "Advanced integrations", "Dedicated support"],
      popular: false
    }
  ];

  return (
    <div className="bg-background py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-pricing-title">
            Plans & Pricing
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''}`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold" data-testid={`price-${plan.name.toLowerCase()}`}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground text-sm ml-1">
                    {plan.period}
                  </span>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary text-primary-foreground' : 'variant-outline'}`}
                  variant={plan.popular ? 'default' : 'outline'}
                  data-testid={`button-select-${plan.name.toLowerCase()}`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}