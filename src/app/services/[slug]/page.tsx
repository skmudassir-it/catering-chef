import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faRing, faBuilding, faBox, faGlassCheers, faCakeCandles, faFire, faArrowLeft, faCheckCircle, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface ServiceData {
  title: string;
  subtitle: string;
  description: string;
  icon: IconDefinition;
  image: string;
  features: string[];
  includes: string[];
  ideal: string;
  duration: string;
  pricing: string;
}

const servicesMap: Record<string, ServiceData> = {
  "private-dining": {
    title: "Private Dining",
    subtitle: "Restaurant-quality meals in the comfort of your home",
    description: "Experience a bespoke multi-course dinner crafted tableside by your personal chef. From romantic date nights to anniversary celebrations, every detail is tailored to your preferences — menu design, wine pairing, table setting, and service.",
    icon: faUtensils,
    image: "/images/services/private-dining.jpg",
    features: [
      "Custom 4–7 course tasting menu designed with you",
      "Tableside preparation and plating by your chef",
      "Wine and cocktail pairing recommendations",
      "Complete setup, service, and kitchen cleanup",
      "Dietary accommodations: vegan, gluten-free, keto, and more",
    ],
    includes: ["Personal chef", "Menu consultation", "Table setting & decor", "Server (optional)", "Full cleanup"],
    ideal: "Date nights, anniversaries, birthdays, small dinner parties (2–12 guests)",
    duration: "3–5 hours",
    pricing: "From $125/person",
  },
  "wedding-catering": {
    title: "Wedding Catering",
    subtitle: "Your dream wedding menu, flawlessly executed",
    description: "Your wedding day deserves extraordinary cuisine. We work closely with you to design a menu that reflects your tastes and your love story — from cocktail hour to the last dance. Full-service catering includes tastings, rentals coordination, and professional service staff.",
    icon: faRing,
    image: "/images/services/wedding-catering.jpg",
    features: [
      "Custom menu design with private tasting session",
      "Passed hors d'oeuvres, plated dinners, or buffet style",
      "Champagne toast, wine service, and craft cocktails",
      "Late-night snack station or dessert bar",
      "Rentals coordination (tables, chairs, linens, china)",
    ],
    includes: ["Menu tasting", "Setup & breakdown", "Service staff", "Bar service", "Cake cutting"],
    ideal: "Weddings, receptions, rehearsal dinners, bridal showers (20–300 guests)",
    duration: "Full-day service",
    pricing: "From $85/person",
  },
  "corporate-events": {
    title: "Corporate Events",
    subtitle: "Impress your clients and energize your team",
    description: "From boardroom lunches to company-wide galas, we deliver polished, professional catering that reflects your brand. Our corporate packages are designed for seamless execution with minimal disruption to your business.",
    icon: faBuilding,
    image: "/images/services/corporate-events.jpg",
    features: [
      "Executive lunch boxes and buffet setups for meetings",
      "Holiday party and gala dinner catering",
      "Client entertainment: cocktail receptions and seated dinners",
      "Team-building cooking classes (add-on)",
      "Branded menus and presentation aligned with your company",
    ],
    includes: ["Menu consultation", "Delivery & setup", "Service staff", "Branded presentation", "Dietary accommodations"],
    ideal: "Office lunches, holiday parties, client dinners, team celebrations, conferences",
    duration: "2–8 hours",
    pricing: "From $45/person",
  },
  "meal-prep": {
    title: "Weekly Meal Prep",
    subtitle: "Chef-crafted meals, delivered fresh to your door",
    description: "Say goodbye to meal planning and grocery shopping. Our chef prepares a rotating menu of healthy, delicious meals each week — fully cooked, packaged, and delivered. Just heat and enjoy restaurant-quality food at home.",
    icon: faBox,
    image: "/images/services/meal-prep.jpg",
    features: [
      "Rotating weekly menu with 8–12 options to choose from",
      "All dietary preferences supported: paleo, keto, vegan, Mediterranean",
      "Fresh, locally sourced ingredients — never frozen",
      "Delivered twice weekly to ensure peak freshness",
      "Nutritional information and reheating instructions included",
    ],
    includes: ["Menu selection", "Chef preparation", "Packaging & labeling", "Delivery 2x/week", "Nutritional info"],
    ideal: "Busy professionals, families, fitness enthusiasts, seniors",
    duration: "Weekly subscription",
    pricing: "From $12/meal",
  },
  "cocktail-hour": {
    title: "Cocktail & Hors d'oeuvres",
    subtitle: "Sophisticated bites and handcrafted drinks",
    description: "Elevate your next gathering with artfully presented passed appetizers and a custom cocktail program. Our mixologists and chefs collaborate to create a seamless flow of flavors that keeps guests mingling and delighted.",
    icon: faGlassCheers,
    image: "/images/services/cocktail-hour.jpg",
    features: [
      "6–12 passed hors d'oeuvres options, hot and cold",
      "Craft cocktail menu with 2–3 signature drinks",
      "Professional bartenders and servers included",
      "Interactive stations: oyster bar, carving station, sushi rolling",
      "Custom ice, glassware, and garnishes",
    ],
    includes: ["Bartender", "Glassware", "Mixers & garnishes", "Ice service", "Setup & cleanup"],
    ideal: "Cocktail parties, gallery openings, product launches, networking mixers",
    duration: "3–5 hours",
    pricing: "From $55/person",
  },
  "dessert-bar": {
    title: "Dessert & Pastry Bar",
    subtitle: "A sweet finale your guests will never forget",
    description: "Our pastry chef creates stunning dessert displays that are as beautiful as they are delicious. From elegant wedding cakes to interactive sundae stations, every sweet creation is made from scratch with premium ingredients.",
    icon: faCakeCandles,
    image: "/images/services/dessert-bar.jpg",
    features: [
      "Custom cakes: wedding, celebration, tiered, sculpted",
      "Dessert table with 8–15 varieties of mini pastries and confections",
      "Interactive stations: crepe, sundae, chocolate fountain",
      "Macaron towers, petit fours, and French patisserie",
      "Dietary options: gluten-free, sugar-free, vegan desserts",
    ],
    includes: ["Pastry chef", "Custom cake design", "Display setup", "Serving ware", "Take-home boxes"],
    ideal: "Weddings, birthdays, baby showers, corporate celebrations, holiday parties",
    duration: "Setup + service",
    pricing: "From $25/person",
  },
  "bbq-grilling": {
    title: "BBQ & Grilling",
    subtitle: "Smoky flavors and outdoor feasts",
    description: "Fire up your next gathering with our premium BBQ catering. From Texas-style brisket to cedar-plank salmon, our pitmasters bring the smoke and the sizzle to your backyard, park, or venue.",
    icon: faFire,
    image: "/images/services/bbq-grilling.jpg",
    features: [
      "Premium meats: brisket, pulled pork, ribs, chicken, salmon",
      "House-made sauces, rubs, and marinades",
      "Seasonal sides: cornbread, slaw, mac & cheese, grilled vegetables",
      "On-site grilling and carving station",
      "Full setup with chafing dishes, serveware, and cleanup",
    ],
    includes: ["Pitmaster/grill chef", "Grill & equipment", "Sauces & rubs", "Serving setup", "Full cleanup"],
    ideal: "Company picnics, family reunions, birthday parties, tailgates, casual weddings",
    duration: "4–8 hours",
    pricing: "From $35/person",
  },
};

export function generateStaticParams() {
  return Object.keys(servicesMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesMap[slug];
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.subtitle };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesMap[slug];

  if (!service) {
    return (
      <section className="py-20 text-center">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <Link href="/services" className="inline-flex mt-4">
          <Button variant="outline">Back to Services</Button>
        </Link>
      </section>
    );
  }

  const related = Object.entries(servicesMap)
    .filter(([s]) => s !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 sm:py-28 bg-hero-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <FontAwesomeIcon icon={faArrowLeft} className="size-3" />
            Back to Services
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <FontAwesomeIcon icon={service.icon} className="size-6" />
            </div>
            <div>
              <Badge className="mb-2" variant="secondary">{service.duration}</Badge>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{service.title}</h1>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">{service.subtitle}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              <div className="w-full h-64 sm:h-80 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">About This Service</h2>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
              <Separator />
              <div>
                <h2 className="text-2xl font-bold mb-6">What You Get</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <FontAwesomeIcon icon={faCheckCircle} className="size-4 text-primary mt-1 flex-shrink-0" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Pricing</span>
                    <p className="font-semibold text-lg text-primary">{service.pricing}</p>
                  </div>
                  <Separator />
                  <div>
                    <span className="text-muted-foreground">Duration</span>
                    <p className="font-semibold">{service.duration}</p>
                  </div>
                  <Separator />
                  <div>
                    <span className="text-muted-foreground">Ideal For</span>
                    <p className="font-semibold">{service.ideal}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg">What&apos;s Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <FontAwesomeIcon icon={faCheckCircle} className="size-3 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="glass-card bg-primary text-primary-foreground border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Ready to Book?</CardTitle>
                  <CardDescription className="text-primary-foreground/80">
                    Let&apos;s discuss your event and create a custom proposal.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/contact" className="inline-flex w-full">
                    <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                      <FontAwesomeIcon icon={faPhone} className="mr-2 size-4" />
                      Get a Free Quote
                    </Button>
                  </Link>
                  <Link href="/contact" className="inline-flex w-full">
                    <Button variant="outline" className="w-full border-white/30 text-white hover:bg-white/10">
                      <FontAwesomeIcon icon={faEnvelope} className="mr-2 size-4" />
                      Contact Us
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Other Services You Might Like</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map(([relSlug, rel]) => (
              <Link key={relSlug} href={`/services/${relSlug}`} className="group block">
                <Card className="glass-card transition-shadow hover:shadow-lg h-full overflow-hidden">
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-2">
                      <FontAwesomeIcon icon={rel.icon} className="size-4" />
                    </div>
                    <CardTitle className="text-base">{rel.title}</CardTitle>
                    <CardDescription className="text-xs">{rel.subtitle}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
