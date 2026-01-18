import { Button } from "@/components/ui/button";
import { ArrowRight, Recycle, Factory, PackageCheck } from "lucide-react";
import { Link } from "wouter";

export default function Solutions() {
  const solutions = [
    {
      id: "recycling",
      icon: Recycle,
      title: "Plastic Recycling & Regeneration",
      subtitle: "From Bale to Pellet",
      desc: "Complete traceability for the circular economy. Track material origin, contamination levels, and yield loss through every stage of the recycling process.",
      benefits: [
        "PCR (Post-Consumer Recycled) Certification Support",
        "Contamination & Yield Loss Tracking",
        "Supplier Quality Grading",
        "Mass Balance Calculation"
      ],
      color: "text-green-500",
      bg: "bg-green-500/10",
      border: "border-green-500/20"
    },
    {
      id: "manufacturing",
      icon: Factory,
      title: "General Manufacturing",
      subtitle: "Discrete & Process Manufacturing",
      desc: "End-to-end visibility for assembly lines. Ensure every component is accounted for and every product meets quality standards before shipping.",
      benefits: [
        "BOM (Bill of Materials) Consumption",
        "WIP (Work in Progress) Tracking",
        "OEE (Overall Equipment Effectiveness) Monitoring",
        "Digital Batch Records"
      ],
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20"
    },
    {
      id: "logistics",
      icon: PackageCheck,
      title: "Warehousing & Logistics",
      subtitle: "High-Velocity Inventory",
      desc: "Optimize your warehouse operations with real-time inventory tracking. Reduce picking errors and ensure FIFO compliance.",
      benefits: [
        "Location Management (Bin/Rack)",
        "FIFO/FEFO Enforcement",
        "Pick & Pack Verification",
        "Automated Shipping Documents"
      ],
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      border: "border-orange-500/20"
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          Industry-Specific <span className="text-primary">Solutions</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          We understand that every industry has unique traceability requirements. TraceOps is pre-configured to meet the standards of your sector.
        </p>
      </section>

      <section className="container space-y-24">
        {solutions.map((solution, index) => (
          <div key={solution.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
            <div className="flex-1 space-y-6">
              <div className={`inline-flex items-center justify-center p-3 rounded-xl ${solution.bg} ${solution.color} mb-4`}>
                <solution.icon className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold">{solution.title}</h2>
              <p className="text-xl font-medium text-primary">{solution.subtitle}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {solution.desc}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {solution.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/50">
                    <div className={`w-2 h-2 rounded-full ${solution.color.replace('text-', 'bg-')}`} />
                    <span className="text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Link href="/contact">
                  <Button className="font-bold">
                    Get {solution.title.split(' ')[0]} Solution
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <div className={`relative aspect-video rounded-xl overflow-hidden border ${solution.border} bg-card shadow-2xl group`}>
                <div className={`absolute inset-0 ${solution.bg} opacity-20 group-hover:opacity-30 transition-opacity`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-sm text-muted-foreground">
                    [ Placeholder: {solution.title} Dashboard UI ]
                  </span>
                </div>
                {/* Decorative UI elements */}
                <div className="absolute top-4 left-4 right-4 h-8 bg-background/50 rounded border border-border/50 flex items-center px-3 gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <div className="absolute bottom-4 left-4 w-1/3 h-32 bg-background/50 rounded border border-border/50" />
                <div className="absolute bottom-4 right-4 w-1/2 h-48 bg-background/50 rounded border border-border/50" />
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="container py-24 mt-12">
        <div className="bg-primary text-primary-foreground rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Don't see your industry?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              TraceOps is highly configurable. Our team can adapt the platform to fit your specific workflow requirements.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg font-bold px-8 h-14">
                Talk to an Expert
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
