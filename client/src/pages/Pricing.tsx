import { Button } from "@/components/ui/button";
import { Check, HelpCircle } from "lucide-react";
import { Link } from "wouter";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Pricing() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          Simple, Transparent <span className="text-primary">Pricing</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Choose the plan that fits your scale. No hidden fees for implementation or support.
        </p>
      </section>

      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <div className="flex flex-col p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-heading font-bold mb-2">Starter</h3>
            <p className="text-muted-foreground mb-6">For small facilities getting started with digital traceability.</p>
            <div className="text-4xl font-bold mb-8">
              Contact Us
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {[
                "Up to 5 Users",
                "Basic Inventory Tracking",
                "Standard Reports",
                "Email Support",
                "1 Location"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button variant="outline" className="w-full font-bold">Get Quote</Button>
            </Link>
          </div>

          {/* Professional Plan */}
          <div className="flex flex-col p-8 rounded-xl border-2 border-primary bg-card relative shadow-2xl shadow-primary/10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
              Most Popular
            </div>
            <h3 className="text-2xl font-heading font-bold mb-2">Professional</h3>
            <p className="text-muted-foreground mb-6">For growing manufacturers needing full compliance control.</p>
            <div className="text-4xl font-bold mb-8">
              Contact Us
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {[
                "Up to 20 Users",
                "Advanced Traceability (Batch/Lot)",
                "QA Module & Inspections",
                "Label Printing Engine",
                "Priority Support",
                "Up to 3 Locations"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90">Get Quote</Button>
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="flex flex-col p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-heading font-bold mb-2">Enterprise</h3>
            <p className="text-muted-foreground mb-6">For large-scale operations requiring custom integration.</p>
            <div className="text-4xl font-bold mb-8">
              Custom
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {[
                "Unlimited Users",
                "Full API Access",
                "ERP Integration (SAP/Oracle)",
                "Dedicated Success Manager",
                "SLA Guarantees",
                "Unlimited Locations"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button variant="outline" className="w-full font-bold">Contact Sales</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container max-w-4xl mx-auto pb-24">
        <h2 className="text-3xl font-heading font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <div className="grid gap-6">
          {[
            {
              q: "Do I need to buy specific hardware?",
              a: "TraceOps works on standard Android PDAs (Zebra, Honeywell) and smartphones. We can recommend hardware partners if needed."
            },
            {
              q: "How long does implementation take?",
              a: "For the Starter plan, you can be up and running in less than a week. Professional implementations typically take 2-4 weeks depending on data migration needs."
            },
            {
              q: "Is my data secure?",
              a: "Yes. We use bank-grade encryption for all data and host on secure AWS infrastructure with regular backups."
            },
            {
              q: "Can I export my data?",
              a: "Absolutely. You own your data. You can export all records to CSV/Excel at any time via the reporting module."
            }
          ].map((faq, i) => (
            <div key={i} className="p-6 rounded-lg border border-border bg-card/50">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                {faq.q}
              </h4>
              <p className="text-muted-foreground pl-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
