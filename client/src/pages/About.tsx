import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero */}
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          Our Mission is <span className="text-primary">Transparency</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          We are building the digital infrastructure for the next generation of sustainable manufacturing.
        </p>
      </section>

      {/* Story */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">TraceOps</strong> was founded by a team of manufacturing engineers and software architects who were frustrated by the lack of modern tools for the factory floor.
            </p>
            <p>
              Traditional ERPs are too rigid and expensive, while spreadsheets are error-prone and unscalable. We saw a need for a middle ground: a flexible, cloud-native platform that puts the operator first.
            </p>
            <p>
              Today, TraceOps is trusted by facilities across the globe to track millions of units annually, ensuring quality, compliance, and efficiency.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-auto md:h-[400px] rounded-xl overflow-hidden border border-primary/20 bg-card">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background z-10" />
            {/* Abstract representation of team/office */}
            <div className="absolute inset-0 flex items-center justify-center">
               <span className="font-mono text-sm text-muted-foreground">[ Placeholder: Team Photo or Office Shot ]</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-secondary/20 border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Items Tracked", value: "50M+" },
              { label: "Facilities", value: "100+" },
              { label: "Countries", value: "12" },
              { label: "Uptime", value: "99.9%" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container py-24">
        <h2 className="text-3xl font-heading font-bold mb-12 text-center">Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Operator First",
              desc: "We design for the person on the floor holding the scanner, not just the executive in the boardroom."
            },
            {
              title: "Data Integrity",
              desc: "We believe data should be immutable and transparent. No fudging numbers, no hidden edits."
            },
            {
              title: "Continuous Improvement",
              desc: "Just like the factories we serve, we are constantly iterating and improving our platform."
            }
          ].map((value, i) => (
            <div key={i} className="p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
              <h3 className="text-xl font-heading font-bold mb-4 text-foreground">{value.title}</h3>
              <p className="text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Join the Team</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          We are always looking for talented engineers and industry experts to help us build the future of traceability.
        </p>
        <Button variant="outline" size="lg" className="font-bold">
          View Open Positions
        </Button>
      </section>
    </div>
  );
}
