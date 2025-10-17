import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Portfolio Manager",
      company: "Wealth Management Co.",
      content: "BuyVestor has transformed how we track client portfolios. The real-time insights and tax optimization features are game-changers.",
      rating: 5
    },
    {
      name: "Michael Chen", 
      role: "Individual Investor",
      company: "Self-managed",
      content: "Finally, a platform that connects all my accounts in one place. The interface is clean and the analytics are incredibly detailed.",
      rating: 5
    },
    {
      name: "Jessica Rodriguez",
      role: "Financial Advisor", 
      company: "Rodriguez Financial",
      content: "The automated tax reporting alone saves me hours every month. My clients love the transparency and detailed performance tracking.",
      rating: 5
    },
    {
      name: "David Kim",
      role: "Crypto Investor",
      company: "DeFi Enthusiast", 
      content: "Perfect for tracking both traditional and crypto investments. The real-time portfolio updates keep me informed on all market movements.",
      rating: 5
    },
    {
      name: "Amanda Foster",
      role: "Investment Analyst",
      company: "Foster Capital",
      content: "The API access and custom reporting features make this indispensable for our team. Excellent support and reliable data.",
      rating: 5
    },
    {
      name: "Robert Martinez",
      role: "Day Trader", 
      company: "Independent",
      content: "As someone who makes dozens of trades daily, BuyVestor's real-time tracking and performance analytics are absolutely essential.",
      rating: 5
    }
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 2 },
      '(min-width: 1024px)': { slidesToScroll: 3 }
    }
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="bg-background py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
            Here's What Others Are Saying
          </h2>
        </div>
        
        <div className="relative">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 min-w-0">
                  <Card className="border-card-border h-full mx-2" data-testid={`testimonial-card-${index}`}>
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center mb-3">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed flex-1">
                        "{testimonial.content}"
                      </p>
                      
                      <div className="border-t border-card-border pt-4 mt-auto">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/25 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="font-medium text-sm">{testimonial.name}</div>
                            <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                            <div className="text-xs text-muted-foreground">{testimonial.company}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Controls */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            data-testid="button-testimonials-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
            onClick={scrollNext}
            disabled={!canScrollNext}
            data-testid="button-testimonials-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}