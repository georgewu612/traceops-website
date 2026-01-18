import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useI18n } from "@/contexts/I18nContext";

export default function About() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero */}
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          {t("about.title")} <span className="text-primary">{t("about.titleHighlight")}</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {t("about.desc")}
        </p>
      </section>

      {/* Story */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              {t("about.p1")}
            </p>
            <p>
              {t("about.p2")}
            </p>
            <p>
              {t("about.p3")}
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
              { label: t("about.statsItems"), value: "50M+" },
              { label: t("about.statsFacilities"), value: "100+" },
              { label: t("about.statsCountries"), value: "12" },
              { label: t("about.statsUptime"), value: "99.9%" }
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
        <h2 className="text-3xl font-heading font-bold mb-12 text-center">{t("about.valuesTitle")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: t("about.val1Title"),
              desc: t("about.val1Desc")
            },
            {
              title: t("about.val2Title"),
              desc: t("about.val2Desc")
            },
            {
              title: t("about.val3Title"),
              desc: t("about.val3Desc")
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
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">{t("about.joinTitle")}</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          {t("about.joinDesc")}
        </p>
        <Button variant="outline" size="lg" className="font-bold">
          {t("about.viewPositions")}
        </Button>
      </section>
    </div>
  );
}
