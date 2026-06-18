import type { Metadata } from "next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Gallery" };

const categories = ["All", "Private Dining", "Event Catering", "Meal Prep", "Holiday Feasts"];

const projects = [
  { title: "Garden Anniversary Dinner", category: "Private Dining", description: "Six-course tasting menu for a 25th anniversary celebration under the stars.", image: "/images/projects/garden-dinner.svg" },
  { title: "Corporate Gala Buffet", category: "Event Catering", description: "International buffet for 150 guests at a tech company's annual celebration.", image: "/images/projects/corporate-gala.svg" },
  { title: "Weekly Keto Meal Prep", category: "Meal Prep", description: "Custom keto meal plans for a fitness-focused family of four.", image: "/images/projects/keto-meals.svg" },
  { title: "Thanksgiving Feast", category: "Holiday Feasts", description: "Full traditional Thanksgiving dinner for 18 guests with all the trimmings.", image: "/images/projects/thanksgiving.svg" },
  { title: "Beach Wedding Reception", category: "Event Catering", description: "Coastal-inspired menu for a sunset wedding reception on the shore.", image: "/images/projects/beach-wedding.svg" },
  { title: "Date Night Dinner", category: "Private Dining", description: "Romantic four-course dinner with champagne and candlelight.", image: "/images/projects/date-night.svg" },
  { title: "Vegan Weekly Prep", category: "Meal Prep", description: "Plant-based meal prep program for a busy professional couple.", image: "/images/projects/vegan-prep.svg" },
  { title: "Christmas Eve Dinner", category: "Holiday Feasts", description: "European-inspired Christmas Eve feast for a multi-generational family.", image: "/images/projects/christmas-eve.svg" },
  { title: "Birthday Brunch Party", category: "Event Catering", description: "Elegant brunch buffet for a 50th birthday celebration.", image: "/images/projects/birthday-brunch.svg" },
];

export default function ProjectsPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Our Gallery</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">A taste of what we create — from intimate dinners to grand celebrations.</p>
        </div>
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="flex flex-wrap mb-8 bg-transparent gap-2 justify-center">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c} className="rounded-full">{c}</TabsTrigger>
            ))}
          </TabsList>
          {categories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.filter((p) => cat === "All" || p.category === cat).map((p) => (
                  <Card key={p.title} className="glass-card overflow-hidden transition-shadow hover:shadow-lg">
                    <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <CardHeader>
                      <Badge variant="secondary" className="w-fit mb-1">{p.category}</Badge>
                      <CardTitle className="text-lg">{p.title}</CardTitle>
                      <CardDescription>{p.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
