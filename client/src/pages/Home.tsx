import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, BarChart3, ScanLine, Layers, Users, FileText, Lock } from "lucide-react";
import { Link } from "wouter";
import { useI18n } from "@/contexts/I18nContext";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="flex flex-col gap-6"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono font-medium w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                {t("hero.tag")}
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight tracking-tight">
                {t("hero.title")}
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                {t("hero.desc")}
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-4">
                <Link href="/contact">
                  <Button size="lg" className="text-lg font-bold px-8 h-14 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    {t("nav.bookDemo")} <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/product">
                  <Button size="lg" variant="outline" className="text-lg font-bold px-8 h-14 border-primary/20 hover:bg-primary/5 hover:text-primary">
                    {t("hero.viewProduct")}
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div variants={itemVariants} className="flex items-center gap-8 mt-8 text-sm text-muted-foreground font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{t("hero.iso")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{t("hero.sync")}</span>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-lg overflow-hidden border border-primary/20 shadow-[0_0_50px_rgba(16,185,129,0.1)] bg-card/50 backdrop-blur-sm group">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                <img 
                  src="/images/hero-dashboard.png" 
                  alt="TraceOps Dashboard Interface" 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Floating UI Elements for depth */}
                <div className="absolute -bottom-6 -right-6 w-64 h-32 bg-card border border-primary/20 rounded-lg shadow-2xl z-20 p-4 hidden md:block animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-muted-foreground">System Status</span>
                    <span className="text-xs font-mono text-primary">● Online</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[85%] rounded-full" />
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span>Throughput</span>
                      <span>850/1000</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Value Section */}
      <section className="py-24 bg-card/30 border-y border-border/50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{t("value.title")}</h2>
            <p className="text-muted-foreground text-lg">
              {t("value.desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "/images/icon-traceability.png",
                title: t("value.scan"),
                desc: t("value.scanDesc")
              },
              {
                icon: "/images/icon-inventory.png",
                title: t("value.batch"),
                desc: t("value.batchDesc")
              },
              {
                icon: "/images/icon-quality.png",
                title: t("value.qa"),
                desc: t("value.qaDesc")
              },
              {
                icon: "/images/icon-accountability.png",
                title: t("value.accountability"),
                desc: t("value.accountabilityDesc")
              }
            ].map((item, index) => (
              <Card key={index} className="bg-card border-primary/10 hover:border-primary/40 transition-colors group overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="w-16 h-16 mb-4 rounded-lg bg-primary/5 border border-primary/10 p-2 group-hover:bg-primary/10 transition-colors">
                    <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <CardTitle className="text-xl font-heading">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-24 container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Built for the <span className="text-primary">Factory Floor</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              A comprehensive suite of tools designed for operators, managers, and auditors.
            </p>
            
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
              {[
                {
                  id: "item-1",
                  icon: ScanLine,
                  title: "PDA Scanning & Logistics",
                  content: "Seamlessly handle receiving, shipping, and internal transfers with high-speed barcode/QR scanning."
                },
                {
                  id: "item-2",
                  icon: Layers,
                  title: "Production Traceability",
                  content: "Map input materials to output products. Track consumption, yield, and waste in real-time."
                },
                {
                  id: "item-3",
                  icon: ShieldCheck,
                  title: "QA & Release Management",
                  content: "Digital inspection forms with mandatory evidence upload. Auto-block failed batches from shipping."
                },
                {
                  id: "item-4",
                  icon: BarChart3,
                  title: "Real-time Analytics",
                  content: "Live dashboards for inventory levels, production efficiency, and quality metrics."
                }
              ].map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-primary/10">
                  <AccordionTrigger className="hover:text-primary hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      <item.icon className="w-5 h-5 text-primary" />
                      <span className="font-heading font-semibold text-lg">{item.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-30" />
            <div className="relative bg-card border border-primary/20 rounded-xl overflow-hidden shadow-2xl">
              <div className="h-8 bg-muted/50 border-b border-primary/10 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
              </div>
              <div className="p-8 space-y-6 font-mono text-sm">
                <div className="flex justify-between items-center border-b border-primary/10 pb-4">
                  <span className="text-muted-foreground">BATCH_ID</span>
                  <span className="text-primary">#TRC-2024-8892</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <span className="text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-xs">RELEASED</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Origin</span>
                    <span>Plant A - Line 4</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timestamp</span>
                    <span>2024-01-18 14:30:22</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Operator</span>
                    <span>OP_7721 (J. Doe)</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-primary/10">
                  <div className="text-xs text-muted-foreground mb-2">Genealogy Tree</div>
                  <div className="flex gap-2">
                    <div className="h-16 w-1 bg-primary/20 rounded-full relative">
                      <div className="absolute bottom-0 w-full h-3/4 bg-primary rounded-full" />
                    </div>
                    <div className="h-16 w-1 bg-primary/20 rounded-full relative">
                      <div className="absolute bottom-0 w-full h-1/2 bg-primary rounded-full" />
                    </div>
                    <div className="h-16 w-1 bg-primary/20 rounded-full relative">
                      <div className="absolute bottom-0 w-full h-full bg-primary rounded-full" />
                    </div>
                    <div className="flex-1 flex items-end pb-1 text-xs text-primary/60">
                      Input Materials Verified
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 bg-secondary/30 border-y border-border/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Tailored for Your Industry</h2>
            <p className="text-muted-foreground text-lg">Specialized workflows for specific compliance needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Plastic Recycling",
                desc: "Track bale-to-pellet conversion. Manage yield loss, contamination rates, and PCR certification compliance.",
                icon: "♻️"
              },
              {
                title: "General Manufacturing",
                desc: "End-to-end assembly tracking. Component-level traceability and automated BOM consumption.",
                icon: "🏭"
              },
              {
                title: "Warehousing & Logistics",
                desc: "High-velocity inventory management. FIFO enforcement, location tracking, and dispatch verification.",
                icon: "📦"
              }
            ].map((item, index) => (
              <div key={index} className="group relative p-8 bg-card border border-primary/10 hover:border-primary/50 transition-all duration-300 rounded-xl hover:-translate-y-1">
                <div className="text-4xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.desc}</p>
                <Link href="/solutions">
                  <a className="inline-flex items-center text-primary font-bold text-sm hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">How TraceOps Works</h2>
          <p className="text-muted-foreground text-lg">A simplified workflow for complex operations.</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/20 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {[
              { step: "01", title: "Generate QR", desc: "Create unique IDs for materials" },
              { step: "02", title: "Scan Inbound", desc: "Receive and verify goods" },
              { step: "03", title: "Production", desc: "Track consumption & output" },
              { step: "04", title: "QA Check", desc: "Inspect and release batches" },
              { step: "05", title: "Dispatch", desc: "Scan to ship with report" }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center bg-background md:bg-transparent p-4 rounded-lg border md:border-0 border-border">
                <div className="w-12 h-12 rounded-full bg-card border-2 border-primary text-primary flex items-center justify-center font-bold font-mono mb-4 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                  {item.step}
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-24 bg-card border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Enterprise-Grade Security</h2>
              <div className="space-y-6">
                {[
                  { icon: Lock, title: "Role-Based Access Control (RBAC)", desc: "Granular permissions ensure users only access what they need." },
                  { icon: FileText, title: "Immutable Audit Logs", desc: "Every click, scan, and edit is recorded for full compliance." },
                  { icon: ShieldCheck, title: "Data Encryption", desc: "AES-256 encryption for data at rest and TLS 1.3 for data in transit." },
                  { icon: Users, title: "Industrial Stability", desc: "99.9% uptime SLA designed for 24/7 manufacturing environments." }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="mt-1">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-background/50 p-8 rounded-xl border border-primary/10 font-mono text-xs md:text-sm text-muted-foreground overflow-hidden">
              <div className="flex gap-2 mb-4 border-b border-primary/10 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-auto opacity-50">audit_log.json</span>
              </div>
              <div className="space-y-2 opacity-80">
                <p><span className="text-primary">{"{"}</span></p>
                <p className="pl-4">"timestamp": "2024-01-18T14:32:01Z",</p>
                <p className="pl-4">"event_id": "evt_8829102",</p>
                <p className="pl-4">"user": "manager_01",</p>
                <p className="pl-4">"action": "APPROVE_BATCH",</p>
                <p className="pl-4">"resource": "batch_7721",</p>
                <p className="pl-4">"ip_address": "192.168.1.45",</p>
                <p className="pl-4">"status": <span className="text-green-400">"SUCCESS"</span></p>
                <p><span className="text-primary">{"}"}</span></p>
                <p className="text-primary/30 animate-pulse">_</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 container text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold">Ready to digitize your factory floor?</h2>
          <p className="text-xl text-muted-foreground">
            Join the forward-thinking manufacturers who trust TraceOps for their traceability needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="text-lg font-bold px-10 h-16 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                Book a Demo Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg font-bold px-10 h-16">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
