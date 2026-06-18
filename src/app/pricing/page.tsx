import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faStar, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing for all our catering services. Custom quotes available for every event.",
};

const plans = [
  {
    name: "Essentials",
    price: "$35–55",
    unit: "/person",
    description: "Perfect for casual gatherings, office lunches, and small parties.",
    popular: false,
    features: ["Buffet-style service", "3-course menu selection", "Disposable serveware", "Delivery & setup", "2 service staff", "Dietary accommodations"],
  },
  {
    name: "Premium",
    price: "$55–85",
    unit: "/person",
    description: "Our most popular package for weddings, galas, and milestone celebrations.",
    popular: true,
    features: ["Plated or buffet service", "5-course custom menu", "Premium serveware & linens", "Full setup & breakdown", "4-6 service staff", "Bar service included", "Menu tasting session", "Cake cutting service"],
  },
  {
    name: "Signature",
    price: "$85–150",
    unit: "/person",
    description: "The ultimate culinary experience for the most discerning hosts.",
    popular: false,
    features: ["Tableside preparation", "7+ course tasting menu", "Luxury serveware & decor", "Full event coordination", "Dedicated event captain", "Premium open bar", "Private menu tasting", "Custom printed menus", "Late-night snack station"],
  },
];

const addOns = [
  { service: "Craft Cocktail Bar", price: "$15/person" },
  { service: "Dessert & Pastry Bar", price: "$25/person" },
  { service: "Oyster & Seafood Bar", price: "$35/person", coming: true },
  { service: "Tableside Carving Station", price: "$10/person" },
  { service: "Interactive Cooking Station", price: "$20/person" },
  { service: "Late-Night Snack Service", price: "$12/person" },
  { service: "Professional Bartender", price: "$250/event" },
  { service: "Photobooth with Props", price: "$500/event" },
];

export default function PricingPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">Pricing</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every event is unique. These packages provide a starting point — we&apos;ll work with you
            to create a custom proposal that fits your vision and budget.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid gap-8 lg:grid-cols-3 mb-20">
          {plans.map((plan, i) => (
            <Card key={i} className={`glass-card relative ${plan.popular ? "ring-2 ring-primary shadow-lg" : ""}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    <FontAwesomeIcon icon={faStar} className="mr-1 size-3" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.unit}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <FontAwesomeIcon icon={faCheckCircle} className="size-4 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex w-full">
                  <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                    Get Started
                    <FontAwesomeIcon icon={faChevronRight} className="ml-2 size-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Table */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Popular Add-Ons</h2>
          <Card className="glass-card overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Add-On Service</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {addOns.map((addon, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">
                      {addon.service}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary">{addon.price}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <p className="text-center text-sm text-muted-foreground mt-6">
            All pricing is an estimate. Final quotes are tailored to your specific event requirements.
            <br />
            Minimum order: $500 for events within 20 miles. Travel fees may apply beyond.
          </p>
        </div>
      </div>
    </section>
  );
}
