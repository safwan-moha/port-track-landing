import { Star } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Security", "API", "Mobile App"],
    Company: ["About", "Blog", "Careers", "Press", "Partners"],
    Resources: ["Help Center", "Documentation", "Community", "Webinars", "Status"],
    Legal: ["Privacy", "Terms", "Compliance", "Cookies", "Licenses"]
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold" data-testid="text-footer-logo">BuyVestor</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Turn complex investment data into simple next steps with our award-winning platform 
              trusted by growing teams worldwide.
            </p>
            <div className="text-background/60 text-xs">
              © 2024 BuyVestor. All rights reserved.
            </div>
          </div>
          
          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4 text-background" data-testid={`footer-category-${category.toLowerCase()}`}>
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-background/70 hover:text-background text-sm transition-colors"
                      data-testid={`footer-link-${link.toLowerCase().replace(' ', '-')}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="text-background/60 text-sm">
              Made with ❤️ for investors worldwide
            </div>
            <div className="flex items-center space-x-6 text-sm text-background/70">
              <a href="#" className="hover:text-background transition-colors" data-testid="link-twitter">Twitter</a>
              <a href="#" className="hover:text-background transition-colors" data-testid="link-linkedin">LinkedIn</a>
              <a href="#" className="hover:text-background transition-colors" data-testid="link-github">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}