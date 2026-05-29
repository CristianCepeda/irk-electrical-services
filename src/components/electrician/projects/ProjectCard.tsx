import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Project } from "@/lib/electrician/projects-data";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group rounded-md overflow-hidden bg-white border border-[#E0E4EA] shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C2B3A]/60 via-transparent to-transparent" />
        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`text-xs font-bold tracking-wider uppercase px-2.5 py-1 rounded-sm ${
              project.type === "Commercial"
                ? "bg-[#1C2B3A] text-[#08CA09]"
                : "bg-[#08CA09] text-[#1C2B3A]"
            }`}
          >
            {project.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display font-bold text-[#1C2B3A] text-lg mb-1.5 leading-snug">
          {project.title}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-3">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {project.location}
        </div>
        <p className="text-[#6B7280] text-sm leading-relaxed mb-3">{project.description}</p>
        <p className="text-xs font-semibold text-[#1C2B3A]/60 border-t border-[#E0E4EA] pt-3">
          Scope: {project.scope}
        </p>
      </div>
    </article>
  );
}
