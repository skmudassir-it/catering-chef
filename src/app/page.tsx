import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const highlights = [
  { title: "Private Dining", description: "Intimate multi-course dinners prepared in your home for 2–12 guests.", icon: "🍽️" },
  { title: "Weekly Meal Prep", description: "Custom weekly menus prepped and delivered — eat well all week.", icon: "🥗" },
  { title: "Event Catering", description: "Full-service catering for birthdays, anniversaries, and corporate events.", icon: "🎉" },
  { title: "Personal Chef", description: "Ongoing chef service tailored to your dietary preferences and schedule.", icon: "👨‍🍳" },
  { title: "Holiday Feasts", description: "Stress-free holiday meals — we handle the cooking, you enjoy the company.", icon: "🦃" },
  { title: "Cooking Classes", description: "Hands-on or demo-style classes for groups, couples, and team-building.", icon: "📚" },
];

const testimonials = [
  { quote: "Chef Maria transformed my dinner party into an unforgettable experience. Every dish was exquisite!", author: "Sarah K.", role: "Private Dining Client" },
  { quote: "The weekly meal prep service has been life-changing. Healthy, delicious meals without the work.", author: "James T.", role: "Meal Prep Client" },
  { quote: "Our wedding reception catering was flawless. The team was professional, creative, and the food was incredible.", author: "David & Rachel M.", role: "Event Catering" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-orange-50/50 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(194,65,12,0.08),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">Serving the Metro Area Since 2012</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Savory Moments,<br /><span className="text-primary">Crafted for You</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              From intimate private dinners to weekly meal prep, our personal chefs bring restaurant-quality cuisine to your table — crafted with fresh, seasonal ingredients and culinary artistry.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex">
                <Button size="lg">Book a Chef</Button>
              </Link>
              <Link href="/services" className="inline-flex">
                <Button variant="outline" size="lg">Explore Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Our Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From intimate dinners to weekly meal prep, we bring the restaurant experience to your home.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <Card key={h.title} className="glass-card transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="text-3xl mb-2">{h.icon}</div>
                  <CardTitle>{h.title}</CardTitle>
                  <CardDescription>{h.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">What Clients Say</h2>
            <p className="text-muted-foreground">Real stories from real food lovers.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.author} className="glass-card">
                <CardContent className="pt-6">
                  <p className="text-foreground/80 italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="text-sm font-semibold">{t.author}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Ready for Your Savory Moment?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Let us craft a culinary experience tailored to your taste, your event, and your home.
          </p>
          <Link href="/contact" className="inline-flex">
            <Button variant="secondary" size="lg">Get Your Free Consultation</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
