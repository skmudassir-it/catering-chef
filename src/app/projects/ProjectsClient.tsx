"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const categories = [
  { value: "all", label: "All Projects" },
  { value: "wedding", label: "Weddings" },
  { value: "corporate", label: "Corporate" },
  { value: "private", label: "Private Events" },
  { value: "outdoor", label: "Outdoor" },
];

const projects = [
  { title: "Garden Wedding Reception", category: "wedding", description: "150-guest garden reception with farm-to-table menu", image: "/images/projects/wedding-garden.jpg" },
  { title: "Annual Corporate Gala", category: "corporate", description: "Black-tie gala for 300 with five-course dinner", image: "/images/projects/corporate-gala.jpg" },
  { title: "Milestone Birthday Bash", category: "private", description: "Intimate 40-person celebration with cocktail reception", image: "/images/projects/birthday-bash.jpg" },
  { title: "Summer Company BBQ", category: "outdoor", description: "Company picnic with premium grilling for 200", image: "/images/projects/summer-bbq.jpg" },
  { title: "Holiday Feast", category: "corporate", description: "Office holiday party with traditional feast", image: "/images/projects/holiday-feast.jpg" },
  { title: "Sunday Brunch Soiree", category: "private", description: "Elegant baby shower brunch with mimosa bar", image: "/images/projects/brunch-soiree.jpg" },
];

export default function ProjectsClient() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all"
    ? projects
    : projects.filter((p) => p.category === activeTab);

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">Portfolio</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Our Recent Projects</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of events we&apos;ve had the pleasure of catering. Each one is a unique story of flavors, presentation, and happy guests.
          </p>
        </div>

        <Tabs defaultValue="all" value={activeTab} onValueChange={(v: string | null) => setActiveTab(v ?? "all")}>
          <div className="flex justify-center mb-12">
            <TabsList>
              {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>{cat.label}</TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value={activeTab} className="mt-0">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, i) => (
                <div key={i} className="glass-card rounded-xl overflow-hidden group cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm">
                        {categories.find((c) => c.value === project.category)?.label}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
