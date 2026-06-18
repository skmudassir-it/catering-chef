import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Let&apos;s Talk <span className="text-primary">Food</span></h1>
            <p className="text-muted-foreground mb-8">
              Tell us about your event, dietary preferences, and what you&apos;re envisioning. We&apos;ll craft a custom proposal within 24 hours.
            </p>
            <div className="space-y-6">
              <div className="flex gap-3">
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">📍</div>
                <div><h3 className="font-medium">Location</h3><p className="text-sm text-muted-foreground">Serving the Metro Area & Surrounding Suburbs</p></div>
              </div>
              <div className="flex gap-3">
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">📞</div>
                <div><h3 className="font-medium">Phone</h3><p className="text-sm text-muted-foreground">(555) 234-5678</p></div>
              </div>
              <div className="flex gap-3">
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">✉️</div>
                <div><h3 className="font-medium">Email</h3><p className="text-sm text-muted-foreground">hello@savorymoments.com</p></div>
              </div>
              <div className="flex gap-3">
                <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">🕐</div>
                <div><h3 className="font-medium">Hours</h3><p className="text-sm text-muted-foreground">Mon–Fri 8am–7pm · Sat 9am–5pm</p></div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
