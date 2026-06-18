import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const services: Record<string, { title: string; description: string; icon: string; image: string; features: string[]; longDescription: string; pricing: string }> = {
  "private-dining": {
    title: "Private Dining",
    description: "Multi-course gourmet dinners prepared tableside in your home for 2–12 guests.",
    icon: "🍽️",
    image: "/images/services/private-dining.svg",
    features: ["Custom seasonal menus", "Tableside preparation", "Wine pairing available", "Cleanup included", "Dietary accommodations"],
    longDescription: "Our private dining experience brings the finest restaurant directly to your home. Chef Maria crafts bespoke multi-course menus using locally sourced, seasonal ingredients. From amuse-bouche to dessert, every course is prepared and plated tableside — an immersive culinary performance.",
    pricing: "Starting at $85/person (minimum 4 guests)",
  },
  "weekly-meal-prep": {
    title: "Weekly Meal Prep",
    description: "Custom weekly menus prepped fresh and delivered — healthy eating made effortless.",
    icon: "🥗",
    image: "/images/services/weekly-meal-prep.svg",
    features: ["Personalized weekly menus", "All dietary needs supported", "Fresh, never frozen", "Refrigerator-ready packaging", "Reheating instructions included"],
    longDescription: "Skip the grocery shopping, chopping, and cleanup. Our weekly meal prep service delivers fresh, chef-prepared meals customized to your dietary preferences, macros, and flavor profile. Each delivery includes 5 dinners (or lunches) with simple reheating instructions.",
    pricing: "Starting at $179/week for 5 meals (2 servings each)",
  },
  "event-catering": {
    title: "Event Catering",
    description: "Full-service catering for celebrations, corporate events, and special occasions.",
    icon: "🎉",
    image: "/images/services/event-catering.svg",
    features: ["Custom event menus", "Buffet or plated service", "Professional waitstaff", "Rentals coordination", "Bar service available"],
    longDescription: "From intimate garden parties to corporate galas, our event catering team delivers exceptional food and flawless service. We work with you to design a menu that matches your vision, budget, and guest count — then execute it with professionalism and care.",
    pricing: "Starting at $45/person for buffet (minimum 20 guests)",
  },
  "personal-chef": {
    title: "Personal Chef",
    description: "Ongoing chef service — daily or weekly — tailored to your lifestyle and dietary goals.",
    icon: "👨‍🍳",
    image: "/images/services/personal-chef.svg",
    features: ["Flexible scheduling", "Dietary & allergy aware", "Grocery shopping included", "Kitchen cleanup", "Rotating seasonal menus"],
    longDescription: "Your personal chef handles every meal detail — menu planning, grocery shopping, cooking, and cleanup. Whether you need daily dinners or a weekly meal rotation, we adapt to your dietary needs (keto, paleo, vegan, gluten-free) and flavor preferences.",
    pricing: "Starting at $350/week (5 dinners, includes groceries)",
  },
  "holiday-feasts": {
    title: "Holiday Feasts",
    description: "Stress-free holiday meals — we handle everything from appetizers to dessert.",
    icon: "🦃",
    image: "/images/services/holiday-feasts.svg",
    features: ["Traditional & modern menus", "Full holiday dinner", "Sides & desserts", "Delivery & setup", "Post-meal cleanup"],
    longDescription: "Enjoy the holidays without the kitchen stress. We plan, prep, and serve your complete holiday meal — from roasted turkey or prime rib to all the trimmings and a stunning dessert finale. You focus on family; we handle the feast.",
    pricing: "Starting at $65/person (6 guest minimum)",
  },
  "cooking-classes": {
    title: "Cooking Classes",
    description: "Hands-on or demo-style classes for groups, couples, and corporate team-building.",
    icon: "📚",
    image: "/images/services/cooking-classes.svg",
    features: ["Group & private classes", "All skill levels welcome", "Ingredients provided", "Recipe booklets included", "Team-building packages"],
    longDescription: "Learn to cook with confidence in our engaging, hands-on classes. From knife skills to gourmet techniques, our chefs guide you through every step. Perfect for date nights, friend gatherings, or corporate team-building — everyone leaves with new skills and a full stomach.",
    pricing: "Starting at $75/person (minimum 4 participants)",
  },
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services[slug];
  if (!s) return { title: "Not Found" };
  return { title: s.title, description: s.description };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services[slug];
  if (!s) {
    return (
      <section className="py-20"><div className="mx-auto max-w-xl px-4 text-center"><h1 className="text-2xl font-bold">Service Not Found</h1><p className="text-muted-foreground mt-2">This service is not available.</p><Link href="/services" className="inline-flex mt-6"><Button>Back to Services</Button></Link></div></section>
    );
  }
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-sm text-muted-foreground mb-6">
          <Link href="/services" className="hover:text-foreground">Services</Link> / <span className="text-foreground">{s.title}</span>
        </div>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="w-full aspect-[4/3] bg-muted rounded-xl overflow-hidden flex items-center justify-center">
              <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="text-3xl mb-2">{s.icon}</div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{s.title}</h1>
            <p className="text-muted-foreground mb-6">{s.longDescription}</p>
            <Separator className="mb-6" />
            <div className="mb-6">
              <h2 className="font-semibold mb-3">What&apos;s Included</h2>
              <div className="flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <Badge key={f} variant="secondary" className="bg-accent/50 text-accent-foreground">{f}</Badge>
                ))}
              </div>
            </div>
            <div className="mb-8 p-4 rounded-lg bg-muted">
              <span className="text-sm text-muted-foreground">Pricing</span>
              <p className="text-lg font-semibold text-primary">{s.pricing}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex"><Button>Book This Service</Button></Link>
              <Link href="/pricing" className="inline-flex"><Button variant="outline">View All Pricing</Button></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
