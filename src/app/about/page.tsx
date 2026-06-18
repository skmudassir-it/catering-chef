import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faLeaf, faStar, faAward, faUtensils } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the Savory Seasons team — award-winning chefs dedicated to crafting unforgettable culinary experiences.",
};

const values = [
  { icon: faLeaf, title: "Seasonal & Local", description: "We source from local farms and purveyors, letting the seasons guide our menus." },
  { icon: faHeart, title: "Passion-Driven", description: "Every dish is crafted with care, creativity, and genuine love for the culinary arts." },
  { icon: faStar, title: "Excellence", description: "From ingredient selection to table presentation, we hold ourselves to the highest standards." },
];

const team = [
  {
    name: "Chef Marcus Rivera",
    role: "Executive Chef & Founder",
    image: "/images/about/head-chef.jpg",
    bio: "With 15+ years in Michelin-starred kitchens across New York and San Francisco, Marcus brings world-class technique to every event. He founded Savory Seasons to bring fine dining into people's homes.",
    social: { instagram: "#", linkedin: "#" },
  },
  {
    name: "Elena Torres",
    role: "Event Director",
    image: "/images/about/coordinator.jpg",
    bio: "Elena orchestrates every detail — from menu planning to day-of execution. Her background in luxury hospitality ensures every event feels effortless and elegant.",
    social: { instagram: "#", linkedin: "#" },
  },
  {
    name: "Sophie Chen",
    role: "Pastry Chef",
    image: "/images/about/pastry-chef.jpg",
    bio: "A Le Cordon Bleu graduate with a passion for French patisserie, Sophie creates desserts that are as stunning as they are delicious. Her wedding cakes have been featured in Brides Magazine.",
    social: { instagram: "#", linkedin: "#" },
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 sm:py-28 bg-hero-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4" variant="secondary">Our Story</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              Crafting Memorable Culinary Experiences Since 2014
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              What started as a passion for bringing people together around great food has grown
              into one of the region&apos;s most trusted catering companies. We&apos;ve served over 500
              events — and every single one receives the same care and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <Card key={i} className="glass-card text-center">
                <CardHeader>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-3">
                    <FontAwesomeIcon icon={v.icon} className="size-6" />
                  </div>
                  <CardTitle>{v.title}</CardTitle>
                  <CardDescription>{v.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="max-w-7xl mx-auto" />

      {/* Team */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">Meet the Team</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">The People Behind the Plate</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team brings decades of combined experience from top restaurants and luxury hospitality.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <Card key={i} className="glass-card overflow-hidden text-center">
                <div className="w-full h-64 bg-muted flex items-center justify-center overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                  <div className="flex justify-center gap-3">
                    <a href={member.social.instagram} className="text-muted-foreground hover:text-primary transition-colors">
                      <FontAwesomeIcon icon={faInstagram} className="size-4" />
                    </a>
                    <a href={member.social.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                      <FontAwesomeIcon icon={faLinkedin} className="size-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <FontAwesomeIcon icon={faAward} className="size-12 text-white/80 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary-foreground mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Let&apos;s create something delicious together. Reach out for a free consultation.
          </p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 text-base px-8">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
