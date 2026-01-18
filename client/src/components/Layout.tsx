import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/contexts/I18nContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const navItems = [
    { label: t("nav.product"), href: "/product" },
    { label: t("nav.solutions"), href: "/solutions" },
    { label: t("nav.pricing"), href: "/pricing" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-heading font-bold text-2xl tracking-tighter hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
              <div className="w-4 h-4 border-2 border-background rounded-sm" />
            </div>
            <span className="text-foreground">Trace<span className="text-primary">Ops</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={toggleLanguage}>
              <Globe className="w-5 h-5" />
              <span className="sr-only">Toggle Language</span>
              <span className="ml-1 text-xs font-bold">{language.toUpperCase()}</span>
            </Button>
            <Link href="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">{t("nav.login")}</Button>
            </Link>
            <Link href="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                {t("nav.bookDemo")}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-4">
             <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={toggleLanguage}>
              <Globe className="w-5 h-5" />
              <span className="ml-1 text-xs font-bold">{language.toUpperCase()}</span>
            </Button>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[300px] border-l border-border bg-background/95 backdrop-blur">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">Mobile navigation menu</SheetDescription>
                <div className="flex flex-col gap-8 mt-8">
                  <nav className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link 
                        key={item.href} 
                        href={item.href}
                        className={cn(
                          "text-lg font-medium transition-colors hover:text-primary",
                          location === item.href ? "text-primary" : "text-muted-foreground"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="flex flex-col gap-4">
                    <Link href="/login">
                      <Button variant="outline" className="w-full justify-start" onClick={() => setIsMobileMenuOpen(false)}>
                        {t("nav.login")}
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button className="w-full font-bold" onClick={() => setIsMobileMenuOpen(false)}>
                        {t("nav.bookDemo")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            <div className="col-span-1 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl tracking-tighter mb-4">
                <div className="w-6 h-6 bg-primary flex items-center justify-center rounded-sm">
                  <div className="w-3 h-3 border-2 border-background rounded-sm" />
                </div>
                <span>Trace<span className="text-primary">Ops</span></span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("footer.desc")}
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-lg mb-4">{t("footer.product")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/product" className="hover:text-primary transition-colors">{t("nav.product")}</Link></li>
                <li><Link href="/solutions" className="hover:text-primary transition-colors">{t("nav.solutions")}</Link></li>
                <li><Link href="/pricing" className="hover:text-primary transition-colors">{t("nav.pricing")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-lg mb-4">{t("footer.company")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary transition-colors">{t("nav.about")}</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">{t("nav.contact")}</Link></li>
                <li><Link href="/privacy" className="hover:text-primary transition-colors">{t("footer.privacy")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-lg mb-4">{t("footer.connect")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="mailto:contact@traceopsplatform.com" className="hover:text-primary transition-colors">contact@traceopsplatform.com</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {t("footer.rights")}</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-foreground transition-colors">{t("footer.privacy")}</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">{t("footer.terms")}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
