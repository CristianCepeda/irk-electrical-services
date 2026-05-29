import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/electrician/projects/ProjectCard";
import { projects } from "@/lib/electrician/projects-data";
import { BUSINESS } from "@/lib/electrician/business";

export const metadata: Metadata = {
  title: "Project Showcase",
  description:
    "Browse IRK Electrical Services' completed electrical projects across Orlando — panel upgrades, EV charger installations, commercial fit-outs, new construction wiring, and more.",
  openGraph: {
    title: `Project Showcase | ${BUSINESS.name}`,
    description:
      "Completed electrical projects across greater Orlando — residential and commercial.",
  },
};

export default function ProjectsPage() {
  return (
    <main className="pt-18">
      <header className="bg-[#1C2B3A] py-16 md:py-20 text-center">
        <p className="section-label mb-3">Our Work</p>
        <h1 className="heading-lg text-white">Completed Projects</h1>
        <p className="mt-3 text-white/60 max-w-md mx-auto">
          Real jobs. Real results. Browse a sample of our electrical work across
          Orlando and surrounding communities.
        </p>
      </header>

      <div className="container-site py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <aside className="container-site py-12 text-center border-t border-[#E0E4EA]">
        <p className="text-[#6B7280] mb-4">Ready to start your electrical project?</p>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
          Get a Free Estimate
        </Link>
      </aside>
    </main>
  );
}
