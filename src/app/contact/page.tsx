"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faLocationDot, faClock, faCheckCircle, faPaperPlane } from "@fortawesome/free-solid-svg-icons";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
  eventType: z.string().min(1, "Please select an event type"),
  guestCount: z.string().min(1, "Guest count is required"),
  eventDate: z.string().optional(),
  message: z.string().min(10, "Please tell us a bit about your event"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    }
  };

  if (submitted) {
    return (
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-6">
            <FontAwesomeIcon icon={faCheckCircle} className="size-8" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Quote Request Received!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for reaching out! We&apos;ll review your event details and get back to you
            within 24 hours with a custom proposal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+15551234567" className="inline-flex">
              <Button variant="outline">
                <FontAwesomeIcon icon={faPhone} className="mr-2 size-4" />
                Call Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">Contact Us</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Let&apos;s Plan Your Event</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Share your vision with us and we&apos;ll create a custom proposal tailored to your taste, budget, and occasion.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Request a Quote</CardTitle>
                <CardDescription>Fill out the form below and we&apos;ll respond within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Name *</label>
                      <Input {...register("name")} placeholder="Your full name" />
                      {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Email *</label>
                      <Input {...register("email")} type="email" placeholder="you@example.com" />
                      {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Phone *</label>
                      <Input {...register("phone")} type="tel" placeholder="(555) 123-4567" />
                      {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Event Type *</label>
                      <select
                        {...register("eventType")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select event type...</option>
                        <option>Wedding</option>
                        <option>Corporate Event</option>
                        <option>Private Dining</option>
                        <option>Birthday Party</option>
                        <option>BBQ / Outdoor</option>
                        <option>Cocktail Party</option>
                        <option>Other</option>
                      </select>
                      {errors.eventType && <p className="text-sm text-destructive mt-1">{errors.eventType.message}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Guest Count *</label>
                      <Input {...register("guestCount")} type="number" placeholder="Number of guests" />
                      {errors.guestCount && <p className="text-sm text-destructive mt-1">{errors.guestCount.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Event Date</label>
                      <Input {...register("eventDate")} type="date" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Tell Us About Your Event *</label>
                    <Textarea {...register("message")} rows={4} placeholder="Describe your vision, preferences, dietary needs, budget range..." />
                    {errors.message && <p className="text-sm text-destructive mt-1">{errors.message.message}</p>}
                  </div>
                  {error && (
                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg">{error}</div>
                  )}
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    <FontAwesomeIcon icon={faPaperPlane} className="mr-2 size-4" />
                    {isSubmitting ? "Sending..." : "Send Quote Request"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">Contact Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faPhone} className="size-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Phone</p>
                    <a href="tel:+15551234567" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      (555) 123-4567
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faEnvelope} className="size-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Email</p>
                    <a href="mailto:hello@savoryseasons.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      hello@savoryseasons.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faLocationDot} className="size-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-muted-foreground text-sm">
                      123 Culinary Lane<br />
                      Portland, OR 97201
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faClock} className="size-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Hours</p>
                    <p className="text-muted-foreground text-sm">
                      Mon–Fri: 9 AM – 6 PM<br />
                      Sat: 10 AM – 4 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card bg-primary text-primary-foreground border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Need Immediate Help?</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Call us now for urgent inquiries or last-minute event support.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="tel:+15551234567" className="inline-flex w-full">
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                    <FontAwesomeIcon icon={faPhone} className="mr-2 size-4" />
                    (555) 123-4567
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
