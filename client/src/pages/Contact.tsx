import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function Contact() {
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm();

  const onSubmit = async (data: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    toast.success("Message sent successfully! We'll be in touch shortly.");
    reset();
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
          Get in <span className="text-primary">Touch</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Have questions about TraceOps? Ready to schedule a demo? Our team is here to help.
        </p>
      </section>

      <section className="container pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="bg-card border-primary/10">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <a href="mailto:contact@traceopsplatform.com" className="text-muted-foreground hover:text-primary transition-colors">
                      contact@traceopsplatform.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Headquarters</h4>
                    <p className="text-muted-foreground">
                      123 Innovation Drive<br />
                      Tech City, TC 90210<br />
                      United States
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-8 rounded-xl bg-primary/5 border border-primary/10">
              <h3 className="font-heading font-bold text-xl mb-4">Support Hours</h3>
              <p className="text-muted-foreground mb-2">Monday - Friday</p>
              <p className="font-bold text-lg mb-4">9:00 AM - 6:00 PM EST</p>
              <p className="text-sm text-muted-foreground">
                Existing customers with Enterprise plans have access to 24/7 emergency support via their dedicated portal.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-primary/10">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" {...register("firstName", { required: true })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" {...register("lastName", { required: true })} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="john@company.com" {...register("email", { required: true })} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="Acme Manufacturing" {...register("company", { required: true })} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your traceability needs..." 
                    className="min-h-[150px]"
                    {...register("message", { required: true })} 
                  />
                </div>

                <Button type="submit" className="w-full font-bold text-lg h-12" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
