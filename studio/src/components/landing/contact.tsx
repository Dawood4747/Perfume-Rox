'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="bg-background py-20 text-foreground sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Contact
          </span>
          <h2 className="font-headline text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
            Connect With Us
          </h2>
          <p className="text-base text-foreground/75 sm:text-lg">
            Have a question or a special request? We'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Card className="border border-border/50 bg-card/90 shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">Send a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you soon.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-primary">
                      Name
                    </Label>
                    <Input id="name" placeholder="Your Name" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-primary">
                      Email
                    </Label>
                    <Input id="email" type="email" placeholder="you@example.com" className="bg-background" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-medium text-primary">
                    Subject
                  </Label>
                  <Input id="subject" placeholder="Inquiry about..." className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium text-primary">
                    Message
                  </Label>
                  <Textarea id="message" placeholder="Your message here..." rows={5} className="bg-background" />
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6 rounded-2xl border border-border/50 bg-card/80 p-6">
            <div className="space-y-3">
              <h3 className="font-headline text-2xl text-primary">Our Atelier</h3>
              <div className="flex items-start gap-4 text-sm text-foreground/75 sm:text-base">
                <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <p>
                  123 Luxury Lane
                  <br />
                  Scent City, PC 45678
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-headline text-2xl text-primary">Contact Details</h3>
              <div className="space-y-4 text-sm text-foreground/75 sm:text-base">
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 flex-shrink-0 text-accent" />
                  <p>+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 flex-shrink-0 text-accent" />
                  <p>info@perfumerox.com</p>
                </div>
              </div>
            </div>

            <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-xl bg-muted/20 sm:h-64">
              {/* Abstract Map Graphic */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
                backgroundSize: '20px 20px'
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
                  <div className="h-3 w-3 rounded-full bg-accent animate-pulse" />
                  <div className="absolute top-1/2 left-1/2 -ml-16 -mt-8 bg-background/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm border border-border/50 rounded-md whitespace-nowrap">
                    Visit our Atelier
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
