import { TrendingUp } from "lucide-react";

export default function TrustBadge() {
  return (
    <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground mb-8">
      <TrendingUp className="h-4 w-4" />
      <span data-testid="text-trust-badge">Trusted by Growing Teams Worldwide</span>
    </div>
  );
}