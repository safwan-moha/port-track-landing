import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "How do I connect my brokerage accounts?",
      answer: "Simply add your broker credentials through our secure connection wizard. We support over 200+ brokers and apps worldwide."
    },
    {
      question: "Is my financial data secure?", 
      answer: "Yes, we use bank-level security with 256-bit encryption and never store your login credentials. All data is encrypted in transit and at rest."
    },
    {
      question: "What brokers do you support?",
      answer: "We support major brokers including Robinhood, TD Ameritrade, E*TRADE, Fidelity, Charles Schwab, Interactive Brokers and 200+ more."
    },
    {
      question: "Can I track cryptocurrency investments?",
      answer: "Yes, we support cryptocurrency tracking from major exchanges and wallets, including real-time portfolio valuation."
    },
    {
      question: "How accurate are the tax reports?",
      answer: "Our tax reports are generated with precision and are compatible with major tax software. However, we recommend consulting with a tax professional."
    },
    {
      question: "Do you offer customer support?",
      answer: "Yes, we provide email support for all users and priority support for Pro and Enterprise customers."
    }
  ];

  return (
    <div className="bg-background py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-faq-title">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about BuyVestor and investment tracking.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-item-${index}`}>
              <AccordionTrigger className="text-left font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}