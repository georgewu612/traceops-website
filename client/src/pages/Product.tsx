import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowRight, Smartphone, Database, Shield, BarChart, Printer, Truck } from "lucide-react";
import { Link } from "wouter";
import { useI18n } from "@/contexts/I18nContext";

export default function Product() {
  const { t } = useI18n();

  const features = [
    {
      icon: Smartphone,
      title: t("product.pda"),
      desc: t("product.pdaDesc"),
      points: t("product.pdaPoints") as unknown as string[]
    },
    {
      icon: Database,
      title: t("product.hub"),
      desc: t("product.hubDesc"),
      points: t("product.hubPoints") as unknown as string[]
    },
    {
      icon: Shield,
      title: t("product.qa"),
      desc: t("product.qaDesc"),
      points: t("product.qaPoints") as unknown as string[]
    },
    {
      icon: Printer,
      title: t("product.label"),
      desc: t("product.labelDesc"),
      points: t("product.labelPoints") as unknown as string[]
    },
    {
      icon: Truck,
      title: t("product.logistics"),
      desc: t("product.logisticsDesc"),
      points: t("product.logisticsPoints") as unknown as string[]
    },
    {
      icon: BarChart,
      title: t("product.analytics"),
      desc: t("product.analyticsDesc"),
      points: t("product.analyticsPoints") as unknown as string[]
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Header */}
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          {t("product.title")} <span className="text-primary">{t("product.titleHighlight")}</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {t("product.desc")}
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
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12">{t("product.integration")}</h2>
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
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">{t("product.ctaTitle")}</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("product.ctaDesc")}
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg font-bold px-8 h-14 bg-primary text-primary-foreground hover:bg-primary/90">
              {t("nav.bookDemo")} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
