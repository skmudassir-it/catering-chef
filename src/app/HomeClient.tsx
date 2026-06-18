"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import { faUtensils, faRing, faBuilding, faBox, faGlassCheers, faCakeCandles, faFire, faCheckCircle, faStar, faChevronRight, faUsers, faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

// ── Data ──
const services = [
  { icon: faUtensils, title: "Private Dining", description: "Intimate multi-course meals crafted in your home by our chef.", href: "/services/private-dining" },
  { icon: faRing, title: "Wedding Catering", description: "Full-service wedding feasts with custom menus and flawless execution.", href: "/services/wedding-catering" },
  { icon: faBuilding, title: "Corporate Events", description: "Office lunches, galas, and client dinners that impress.", href: "/services/corporate-events" },
  { icon: faBox, title: "Weekly Meal Prep", description: "Fresh, healthy meals delivered to your door every week.", href: "/services/meal-prep" },
  { icon: faGlassCheers, title: "Cocktail & Hors d'oeuvres", description: "Elegant passed appetizers and craft cocktails for any occasion.", href: "/services/cocktail-hour" },
  { icon: faCakeCandles, title: "Dessert & Pastry Bar", description: "Stunning sweet tables with artisan pastries and confections.", href: "/services/dessert-bar" },
  { icon: faFire, title: "BBQ & Grilling", description: "Outdoor cookouts with premium meats and seasonal sides.", href: "/services/bbq-grilling" },
];

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "500+", label: "Events Catered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "3", label: "Award-Winning Chefs" },
];

const testimonials = [
  { quote: "Savory Seasons made our wedding absolutely magical. The food was exquisite, and every guest raved about it for weeks.", author: "Sarah & Michael", event: "Wedding, June 2025", rating: 5 },
  { quote: "Our corporate gala was flawless — from the passed appetizers to the dessert bar. Professional, punctual, and delicious.", author: "Jennifer T.", event: "Corporate Gala, March 2025", rating: 5 },
  { quote: "The private dining experience was beyond expectations. Chef Marcus created a menu that perfectly matched our taste.", author: "David & Lisa K.", event: "Private Dining, April 2025", rating: 5 },
  { quote: "Weekly meal prep has changed our lives. Fresh, creative meals that save us hours every week. Highly recommend!", author: "The Martinez Family", event: "Meal Prep Client", rating: 5 },
  { quote: "The BBQ catering for our company picnic was a huge hit. Everything was perfectly grilled and beautifully presented.", author: "Robert M.", event: "Company Picnic, August 2025", rating: 5 },
  { quote: "We use them for all our client dinners. The attention to detail and menu creativity is unmatched in this area.", author: "Amanda P.", event: "Recurring Client", rating: 5 },
];

export default function HomeClient() {
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));

  return (
    <>
      {/* ── Notification Bar ── */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-500 to-yellow-600 text-white overflow-hidden animate-flash">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-sm font-semibold tracking-wide">
          <span className="inline-block px-8">🍽️ Now booking for Summer 2026 — Reserve your date today! 🍽️</span>
          <span className="inline-block px-8">🍽️ Now booking for Summer 2026 — Reserve your date today! 🍽️</span>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative bg-hero-pattern py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, transparent 0%, oklch(0.52 0.15 35) 100%)" }} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <Badge className="mb-6 text-sm px-4 py-1.5" variant="secondary">Serving Since 2014</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Exquisite Catering &<br />
              <span className="text-primary">Private Chef Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              From intimate dinners to grand celebrations, we craft unforgettable culinary experiences
              with seasonal ingredients and artful presentation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex">
                <Button size="lg" className="text-base px-8">
                  Get a Free Quote
                  <FontAwesomeIcon icon={faChevronRight} className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/services" className="inline-flex">
                <Button variant="outline" size="lg" className="text-base px-8">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-12 border-y border-border/50 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">What We Offer</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Our Catering Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From private dining to large-scale events, every service is tailored to your taste and vision.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.slice(0, 7).map((service, i) => (
              <Link key={i} href={service.href} className="group block">
                <Card className="glass-card transition-shadow hover:shadow-lg h-full overflow-hidden">
                  <CardHeader>
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-3">
                      <FontAwesomeIcon icon={service.icon} className="size-5" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex">
              <Button variant="outline" size="lg">
                View All Services
                <FontAwesomeIcon icon={faChevronRight} className="ml-2 size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 sm:py-24 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We take pride in creating memorable experiences. Here&apos;s what our clients think.
            </p>
          </div>
          <Carousel plugins={[autoplay.current]} opts={{ loop: true, align: "start" }}>
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="glass-card h-full">
                    <CardContent className="pt-6">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <FontAwesomeIcon key={j} icon={faStar} className="size-4 text-yellow-500" />
                        ))}
                      </div>
                      <p className="text-foreground mb-4 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                      <div className="border-t border-border pt-4">
                        <p className="font-semibold text-sm">{t.author}</p>
                        <p className="text-xs text-muted-foreground">{t.event}</p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4" variant="secondary">Why Choose Us</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Crafted With Passion, Served With Pride</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At Savory Seasons, we believe every meal tells a story. Our team of chefs brings decades
                of combined experience from top restaurants to your table, using only the freshest seasonal
                ingredients sourced from local farms and purveyors.
              </p>
              <div className="space-y-4">
                {[
                  { icon: faCheckCircle, text: "Custom menus tailored to your preferences and dietary needs" },
                  { icon: faUsers, text: "Full-service team including chefs, servers, and bartenders" },
                  { icon: faHeart, text: "Locally sourced, seasonal ingredients from trusted farmers" },
                  { icon: faStar, text: "Award-winning culinary team with restaurant pedigree" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <FontAwesomeIcon icon={item.icon} className="size-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <FontAwesomeIcon icon={faUtensils} className="size-24 text-primary/30" />
              </div>
              <Card className="glass-card absolute -bottom-6 -left-6 p-4 max-w-xs">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-primary flex items-center justify-center">
                      <FontAwesomeIcon icon={faStar} className="size-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-bold text-lg">500+</div>
                      <div className="text-sm text-muted-foreground">Events Catered</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary-foreground mb-4">
            Ready to Create an Unforgettable Experience?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss your event. Share your vision and we&apos;ll craft a custom menu that delights every guest.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex">
              <Button size="lg" variant="secondary" className="text-base px-8 bg-white text-primary hover:bg-white/90">
                Get Your Free Quote
                <FontAwesomeIcon icon={faChevronRight} className="ml-2 size-4" />
              </Button>
            </Link>
            <Link href="/services" className="inline-flex">
              <Button size="lg" variant="outline" className="text-base px-8 border-white/30 text-white hover:bg-white/10">
                Browse Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
