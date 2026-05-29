import Image from "next/image";
import type { TeamMember } from "@/lib/electrician/team-data";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex flex-col items-center text-center">
      <div className="relative w-40 h-40 rounded-full overflow-hidden mb-5 ring-4 ring-[#08CA09]/30">
        <Image
          src={member.imageUrl}
          alt={member.name}
          fill
          className="object-cover"
          sizes="160px"
        />
      </div>
      <h3 className="font-display text-xl font-bold text-[#1C2B3A]">{member.name}</h3>
      <p className="text-sm font-bold text-[#08CA09] tracking-wide uppercase mt-1 mb-1">
        {member.title}
      </p>
      <p className="text-xs text-[#6B7280] mb-3">{member.credentials}</p>
      <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">{member.bio}</p>
    </article>
  );
}
