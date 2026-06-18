import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faRing, faBuilding, faBox, faGlassCheers, faCakeCandles, faFire, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our full range of catering services — from private dining to wedding feasts, corporate events, meal prep, and more.",
};

const services = [
  { icon: faUtensils, title: "Private Dining", description: "Intimate multi-course meals crafted in your home by our personal chef. Perfect for date nights, anniversaries, or special celebrations.", href: "/services/private-dining", image: "/images/services/private-dining.jpg" },
  { icon: faRing, title: "Wedding Catering", description: "Full-service wedding feasts with custom menus, tastings, and flawless execution on your big day.", href: "/services/wedding-catering", image: "/images/services/wedding-catering.jpg" },
  { icon: faBuilding, title: "Corporate Events", description: "Office lunches, holiday galas, client dinners, and team celebrations that leave a lasting impression.", href: "/services/corporate-events", image: "/images/services/corporate-events.jpg" },
  { icon: faBox, title: "Weekly Meal Prep", description: "Fresh, chef-prepared meals delivered weekly. Customizable menus for any dietary preference.", href: "/services/meal-prep", image: "/images/services/meal-prep.jpg" },
  { icon: faGlassCheers, title: "Cocktail & Hors d'oeuvres", description: "Elegant passed appetizers and craft cocktails for cocktail parties, openings, and mixers.", href: "/services/cocktail-hour", image: "/images/services/cocktail-hour.jpg" },
  { icon: faCakeCandles, title: "Dessert & Pastry Bar", description: "Stunning sweet tables with artisan pastries, cakes, chocolates, and confections for any event.", href: "/services/dessert-bar", image: "/images/services/dessert-bar.jpg" },
  { icon: faFire, title: "BBQ & Grilling", description: "Outdoor cookouts featuring premium meats, seasonal sides, and smoky flavors cooked to perfection.", href: "/services/bbq-grilling", image: "/images/services/bbq-grilling.jpg" },
];

export default function ServicesPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">Our Services</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Culinary Excellence for Every Occasion</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From intimate dinners to grand celebrations, every menu is custom-crafted with the freshest seasonal ingredients.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Link key={i} href={service.href} className="group block">
              <Card className="glass-card transition-shadow hover:shadow-lg h-full overflow-hidden">
                <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-3">
                    <FontAwesomeIcon icon={service.icon} className="size-5" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn more <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
