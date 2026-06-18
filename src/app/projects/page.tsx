import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Browse our portfolio of catered events — weddings, corporate galas, private parties, and more.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
