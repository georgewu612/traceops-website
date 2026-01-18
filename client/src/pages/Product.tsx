import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowRight, Smartphone, Database, Shield, BarChart, Printer, Truck } from "lucide-react";
import { Link } from "wouter";

export default function Product() {
  const features = [
    {
      icon: Smartphone,
      title: "Mobile PDA Application",
      desc: "Ruggedized Android app for shop floor operators. Scan barcodes, QR codes, and RFID tags instantly.",
      points: ["Offline mode support", "Camera & laser scanner compatible", "User-friendly touch interface"]
    },
    {
      icon: Database,
      title: "Centralized Data Hub",
      desc: "A single source of truth for all your manufacturing data. Connects silos into one unified stream.",
      points: ["Real-time synchronization", "RESTful API integration", "Secure cloud storage"]
    },
    {
      icon: Shield,
      title: "Quality Assurance Suite",
      desc: "Digitize your QA processes. Enforce mandatory checks before goods can move to the next stage.",
      points: ["Customizable inspection forms", "Photo evidence upload", "Auto-quarantine logic"]
    },
    {
      icon: Printer,
      title: "Labeling Engine",
      desc: "Design and print industrial labels directly from the platform. Support for ZPL and PDF formats.",
      points: ["Dynamic QR generation", "Batch printing", "Custom templates"]
    },
    {
      icon: Truck,
      title: "Logistics Management",
      desc: "Track inbound and outbound shipments with precision. Verify contents against orders.",
      points: ["ASN (Advance Shipping Notice)", "Packing list generation", "Carrier integration"]
    },
    {
      icon: BarChart,
      title: "Analytics Dashboard",
      desc: "Gain insights into production efficiency, yield loss, and inventory turnover.",
      points: ["Customizable widgets", "Export to Excel/CSV", "Scheduled reports"]
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Header */}
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          Powerful Tools for <span className="text-primary">Modern Factories</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          TraceOps provides a comprehensive suite of modules designed to digitize every step of your manufacturing and recycling process.
        </p>
      </section>

      {/* Feature Grid */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-primary/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 h-full">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-heading">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 min-h-[3rem]">
                  {feature.desc}
                </p>
                <ul className="space-y-2">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-24 bg-secondary/20 border-y border-border/50">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12">Seamless Integration</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-70">
            {["SAP", "Oracle", "Microsoft Dynamics", "Salesforce", "Zebra", "Honeywell", "Tableau", "PowerBI"].map((brand, i) => (
              <div key={i} className="flex items-center justify-center p-6 border border-border rounded-lg bg-background/50 font-heading font-bold text-xl">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24 text-center">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 md:p-20">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">See the platform in action</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a personalized demo to see how TraceOps can solve your specific traceability challenges.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg font-bold px-8 h-14 bg-primary text-primary-foreground hover:bg-primary/90">
              Book a Demo <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
