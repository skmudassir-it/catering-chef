import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "About Us" };

const values = [
  { title: "Seasonal & Local", description: "We source fresh ingredients from local farms and purveyors, changing menus with the seasons.", icon: "🌿" },
  { title: "Culinary Craft", description: "Every dish is crafted with professional technique and artistic presentation.", icon: "🔪" },
  { title: "Personal Touch", description: "We learn your preferences, dietary needs, and flavor profile — every service is personalized.", icon: "❤️" },
  { title: "Impeccable Service", description: "Courteous, discreet, and professional — we treat your home with the utmost respect.", icon: "✨" },
];

const team = [
  { name: "Chef Maria Rossi", role: "Founder & Executive Chef", bio: "Trained at Le Cordon Bleu, Chef Maria brings 18 years of fine dining experience to every plate.", image: "/images/about/chef-maria.svg" },
  { name: "James Chen", role: "Sous Chef", bio: "James specializes in Asian-fusion cuisine and is our go-to for creative, bold flavor combinations.", image: "/images/about/chef-james.svg" },
  { name: "Olivia Hart", role: "Pastry Chef", bio: "Olivia's desserts are edible art — from delicate French pastries to show-stopping wedding cakes.", image: "/images/about/chef-olivia.svg" },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Bringing Restaurant Magic <span className="text-primary">to Your Home</span></h1>
              <p className="text-muted-foreground mb-4">
                Savory Moments Catering was born from a simple belief: extraordinary food should be enjoyed in the comfort of your own home, surrounded by the people you love.
              </p>
              <p className="text-muted-foreground mb-4">
                Founded in 2012 by Chef Maria Rossi, we&apos;ve served over 2,500 events — from intimate anniversary dinners to 200-person weddings. Our team of professionally trained chefs brings decades of combined experience in Michelin-starred restaurants, luxury hotels, and destination resorts.
              </p>
              <p className="text-muted-foreground">
                Every service begins with a consultation — we learn your tastes, your dietary needs, and your vision. Then we craft a menu that tells your story through food.
              </p>
            </div>
            <div className="w-full aspect-square bg-muted rounded-xl overflow-hidden flex items-center justify-center">
              <img src="/images/about/kitchen-team.svg" alt="Our kitchen team" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Our Values</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Card key={v.title} className="glass-card text-center">
                <CardHeader>
                  <div className="text-3xl mb-2">{v.icon}</div>
                  <CardTitle className="text-lg">{v.title}</CardTitle>
                  <CardDescription>{v.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Meet the Team</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {team.map((m) => (
              <Card key={m.name} className="glass-card text-center">
                <CardContent className="pt-6">
                  <div className="size-24 mx-auto bg-muted rounded-full overflow-hidden mb-4 flex items-center justify-center">
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{m.role}</p>
                  <p className="text-sm text-muted-foreground">{m.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Let&apos;s Create Something Delicious</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">Schedule a free consultation and tasting with Chef Maria.</p>
          <Link href="/contact" className="inline-flex"><Button variant="secondary" size="lg">Get in Touch</Button></Link>
        </div>
      </section>
    </>
  );
}
