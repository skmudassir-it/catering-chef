import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = { title: "Pricing" };

const plans = [
  {
    name: "Private Dining", price: "$85", unit: "/person",
    description: "Elegant multi-course dining in your home",
    features: ["4–6 course tasting menu", "Tableside preparation", "Wine pairing consultation", "Full cleanup service", "Dietary accommodation"],
    popular: true,
  },
  {
    name: "Weekly Meal Prep", price: "$179", unit: "/week",
    description: "Fresh chef-prepared meals delivered weekly",
    features: ["5 dinners (2 servings each)", "Custom menu planning", "Grocery shopping included", "Reheating instructions", "Dietary preferences supported"],
  },
  {
    name: "Event Catering", price: "$45", unit: "/person",
    description: "Full-service catering for any occasion",
    features: ["Custom event menu", "Buffet or plated service", "Professional waitstaff", "Rental coordination", "Bar service add-on"],
  },
  {
    name: "Personal Chef", price: "$350", unit: "/week",
    description: "Your private chef — daily or weekly",
    features: ["5 dinners per week", "Menu planning", "Grocery shopping", "Kitchen cleanup", "Rotating seasonal menus"],
  },
];

const faqs = [
  { q: "What areas do you serve?", a: "We serve the entire metro area including downtown and surrounding suburbs within a 30-mile radius. Travel fees may apply for locations beyond 20 miles." },
  { q: "How far in advance should I book?", a: "For private dining, we recommend 2 weeks. For events, 4–6 weeks. Meal prep can start within 3–5 days. Holiday bookings fill quickly — reserve 2 months ahead." },
  { q: "Do you accommodate dietary restrictions?", a: "Absolutely! We accommodate all dietary needs including gluten-free, dairy-free, vegan, vegetarian, keto, paleo, and food allergies. Just let us know during the consultation." },
  { q: "What's included in event catering?", a: "Our full-service catering includes menu design, food preparation, professional waitstaff, setup, service, and cleanup. Tableware, linens, and glassware rental coordination is available." },
  { q: "Can I customize the menu?", a: "Yes! Every menu is customized to your preferences. We'll discuss your likes, dislikes, and any special requests during the consultation." },
];

export default function PricingPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Transparent Pricing</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Simple, upfront pricing for every service. No hidden fees, no surprises.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <Card key={p.name} className={`glass-card transition-shadow hover:shadow-lg relative ${p.popular ? "ring-2 ring-primary" : ""}`}>
                {p.popular && <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">Most Popular</Badge>}
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                  <div className="mt-3"><span className="text-3xl font-bold">{p.price}</span><span className="text-muted-foreground text-sm">{p.unit}</span></div>
                </CardHeader>
                <CardContent>
                  <Separator className="mb-4" />
                  <ul className="space-y-2 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span> {f}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/contact" className="w-full inline-flex"><Button className="w-full" variant={p.popular ? "default" : "outline"}>Get Started</Button></Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3 max-w-2xl mx-auto">
            {faqs.map((faq, i) => (
              <details key={i} className="glass-card group p-0 overflow-hidden">
                <summary className="cursor-pointer list-none p-4 font-medium flex items-center justify-between">
                  {faq.q}
                  <svg className="size-4 transition-transform group-open:rotate-180 shrink-0 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <p className="px-4 pb-4 text-muted-foreground text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
