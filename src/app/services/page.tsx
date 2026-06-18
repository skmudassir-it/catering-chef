import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Services" };

const services = [
  { slug: "private-dining", title: "Private Dining", description: "Multi-course gourmet dinners prepared tableside in your home for 2–12 guests.", icon: "🍽️", image: "/images/services/private-dining.svg" },
  { slug: "weekly-meal-prep", title: "Weekly Meal Prep", description: "Custom weekly menus prepped fresh and delivered — healthy eating made effortless.", icon: "🥗", image: "/images/services/weekly-meal-prep.svg" },
  { slug: "event-catering", title: "Event Catering", description: "Full-service catering for celebrations, corporate events, and special occasions.", icon: "🎉", image: "/images/services/event-catering.svg" },
  { slug: "personal-chef", title: "Personal Chef", description: "Ongoing chef service — daily or weekly — tailored to your lifestyle and dietary goals.", icon: "👨‍🍳", image: "/images/services/personal-chef.svg" },
  { slug: "holiday-feasts", title: "Holiday Feasts", description: "Stress-free holiday meals — we handle everything from appetizers to dessert.", icon: "🦃", image: "/images/services/holiday-feasts.svg" },
  { slug: "cooking-classes", title: "Cooking Classes", description: "Hands-on or demo-style classes for groups, couples, and corporate team-building.", icon: "📚", image: "/images/services/cooking-classes.svg" },
];

export default function ServicesPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Our Services</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">From intimate dinners to grand celebrations, every service is tailored to your taste and style.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group">
              <Card className="glass-card overflow-hidden transition-shadow hover:shadow-lg h-full">
                <div className="w-full h-44 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <CardTitle className="group-hover:text-primary transition-colors">{s.title}</CardTitle>
                  <CardDescription>{s.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
