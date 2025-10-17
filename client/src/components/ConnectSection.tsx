import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export default function ConnectSection() {
  const brokerLogos = [
    "Robinhood", "TD Ameritrade", "E*TRADE", "Fidelity", "Charles Schwab", "Interactive Brokers",
    "Webull", "M1 Finance", "Ally Invest", "Vanguard", "Merrill Edge", "TastyWorks"
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 640px)': { slidesToScroll: 2 },
      '(min-width: 768px)': { slidesToScroll: 3 },
      '(min-width: 1024px)': { slidesToScroll: 4 }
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
          <h2 className="text-3xl font-bold text-foreground mb-4">
            <span data-testid="text-connect-title">Connect with every broker</span><br />
            <span data-testid="text-connect-subtitle">and app you love</span>
          </h2>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-md">
            <Input 
              placeholder="Email address"
              className="flex-1"
              data-testid="input-email"
            />
            <Input 
              placeholder="Broker name"
              className="flex-1"
              data-testid="input-broker"
            />
          </div>
          
          <Button 
            className="bg-primary text-primary-foreground px-6"
            data-testid="button-connect-all"
          >
            Connect all
          </Button>
        </div>
        
        {/* Broker Logos Carousel */}
        <div className="relative">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex">
              {brokerLogos.map((broker, index) => (
                <div key={index} className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4 min-w-0">
                  <div 
                    className="bg-muted rounded-lg p-4 w-full h-16 flex items-center justify-center text-xs font-medium text-muted-foreground mx-2 hover-elevate"
                    data-testid={`logo-${broker.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    {broker}
                  </div>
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
            data-testid="button-connect-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
            onClick={scrollNext}
            disabled={!canScrollNext}
            data-testid="button-connect-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}