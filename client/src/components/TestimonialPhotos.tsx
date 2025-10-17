export default function TestimonialPhotos() {
  const testimonialPhotos = [
    { id: 1, name: "Alex Chen", role: "Portfolio Manager" },
    { id: 2, name: "Sarah Williams", role: "Investment Advisor" }, 
    { id: 3, name: "Michael Rodriguez", role: "Financial Analyst" }
  ];

  return (
    <div className="bg-background py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          <span data-testid="text-testimonial-title">Trusted by Investment</span><br />
          <span data-testid="text-testimonial-subtitle">Professionals Worldwide</span>
        </h2>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12">
          {testimonialPhotos.map((person) => (
            <div key={person.id} className="flex flex-col items-center">
              <div 
                className="w-20 h-20 bg-primary/25 rounded-full flex items-center justify-center text-primary font-semibold text-lg mb-2"
                data-testid={`photo-${person.name.toLowerCase().replace(' ', '-')}`}
              >
                {person.name.split(' ').map(n => n[0]).join('')}
              </div>
              <p className="text-sm text-muted-foreground">{person.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}