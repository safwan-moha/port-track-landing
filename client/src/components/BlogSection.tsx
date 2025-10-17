import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, User } from "lucide-react";

export default function BlogSection() {
  const blogPosts = [
    {
      title: "5 Investment Strategies for 2024",
      excerpt: "Discover the top investment strategies that are showing promise in the current market environment.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Strategy"
    },
    {
      title: "Understanding Dividend Investing",
      excerpt: "A comprehensive guide to building passive income through dividend-paying stocks and REITs.", 
      author: "Michael Chen",
      date: "March 12, 2024", 
      readTime: "8 min read",
      category: "Education"
    },
    {
      title: "Tax-Loss Harvesting Guide",
      excerpt: "Learn how to minimize your tax burden while maximizing your investment returns with smart tax strategies.",
      author: "Jessica Rodriguez", 
      date: "March 10, 2024",
      readTime: "6 min read", 
      category: "Tax Planning"
    }
  ];

  return (
    <div className="bg-background py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-blog-title">
            Our Latest Blog
          </h2>
          <p className="text-muted-foreground">
            Stay updated with the latest insights and strategies from our investment experts.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <Card key={index} className="border-card-border hover-elevate cursor-pointer" data-testid={`blog-card-${index}`}>
              <CardHeader className="p-0">
                <div 
                  className="w-full h-48 bg-muted rounded-t-md flex items-center justify-center text-muted-foreground font-medium"
                  data-testid={`blog-image-${index}`}
                >
                  {post.category}
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="text-xs text-primary font-medium">
                  {post.readTime}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}