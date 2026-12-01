import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { CtaBand } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { seo } from "@/data/copy";
import { projectTags, projects } from "@/data/site";

export const metadata: Metadata = {
  title: seo.pages.projects.title,
  description: seo.pages.projects.description,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Stone, in place"
        body="Driveways, courtyards, facades and gardens. Every photograph here is our own work, supplied and installed by Thaha Enterprises."
        image="cobbles/black-cobble-paving"
        accent="slate"
        pattern="circle"
      />
      <section className="py-16 sm:py-24">
        <Container>
          <Gallery items={projects} filters={projectTags} columns="columns-2 md:columns-3 xl:columns-4" />
        </Container>
      </section>
      <CtaBand title="Have a space in mind?" />
    </>
  );
}
