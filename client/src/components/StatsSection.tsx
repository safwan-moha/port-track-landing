export default function StatsSection() {
  const stats = [
    { value: "500k+", label: "Active Users" },
    { value: "700k+", label: "Transactions Tracked" },
    { value: "200", label: "Supported Brokers" }
  ];

  return (
    <div className="bg-foreground py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="text-background">
              <div 
                className="text-4xl font-bold mb-2"
                data-testid={`stat-value-${index}`}
              >
                {stat.value}
              </div>
              <div 
                className="text-background/70 text-lg"
                data-testid={`stat-label-${index}`}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Company logos */}
        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["Company A", "Company B", "Company C", "Company D", "Company E"].map((company, index) => (
              <div 
                key={index}
                className="text-background/60 text-sm font-medium"
                data-testid={`company-logo-${index}`}
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}