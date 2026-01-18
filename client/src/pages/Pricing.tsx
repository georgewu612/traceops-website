import { Button } from "@/components/ui/button";
import { Check, HelpCircle } from "lucide-react";
import { Link } from "wouter";
import { useI18n } from "@/contexts/I18nContext";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Pricing() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen pt-20 pb-20">
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          {t("pricing.title")} <span className="text-primary">{t("pricing.titleHighlight")}</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          {t("pricing.desc")}
        </p>
      </section>

      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <div className="flex flex-col p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-heading font-bold mb-2">{t("pricing.starter")}</h3>
            <p className="text-muted-foreground mb-6">{t("pricing.starterDesc")}</p>
            <div className="text-4xl font-bold mb-8">
              {t("pricing.contactUs")}
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {(t("pricing.starterFeatures") as unknown as string[]).map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button variant="outline" className="w-full font-bold">{t("pricing.getQuote")}</Button>
            </Link>
          </div>

          {/* Professional Plan */}
          <div className="flex flex-col p-8 rounded-xl border-2 border-primary bg-card relative shadow-2xl shadow-primary/10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
              {t("pricing.mostPopular")}
            </div>
            <h3 className="text-2xl font-heading font-bold mb-2">{t("pricing.pro")}</h3>
            <p className="text-muted-foreground mb-6">{t("pricing.proDesc")}</p>
            <div className="text-4xl font-bold mb-8">
              {t("pricing.contactUs")}
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {(t("pricing.proFeatures") as unknown as string[]).map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90">{t("pricing.getQuote")}</Button>
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="flex flex-col p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors">
            <h3 className="text-2xl font-heading font-bold mb-2">{t("pricing.enterprise")}</h3>
            <p className="text-muted-foreground mb-6">{t("pricing.enterpriseDesc")}</p>
            <div className="text-4xl font-bold mb-8">
              {t("pricing.custom")}
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {(t("pricing.enterpriseFeatures") as unknown as string[]).map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button variant="outline" className="w-full font-bold">{t("pricing.contactSales")}</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container max-w-4xl mx-auto pb-24">
        <h2 className="text-3xl font-heading font-bold mb-8 text-center">{t("pricing.faqTitle")}</h2>
        <div className="grid gap-6">
          {[
            {
              q: t("pricing.faq1q"),
              a: t("pricing.faq1a")
            },
            {
              q: t("pricing.faq2q"),
              a: t("pricing.faq2a")
            },
            {
              q: t("pricing.faq3q"),
              a: t("pricing.faq3a")
            },
            {
              q: t("pricing.faq4q"),
              a: t("pricing.faq4a")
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
