"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TEAM_GROWTH_NOTE, TEAM_HEADING, TEAM_MEMBERS } from "@/constants/team";
import { TeamCard } from "./TeamCard";

export function Team() {
  return (
    <section id="equipe" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={TEAM_HEADING.eyebrow}
          title={TEAM_HEADING.title}
          description={TEAM_HEADING.description}
        />

        <Reveal delay={0.1}>
          <p className="mt-14 flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <span className="h-px flex-1 bg-border dark:bg-white/10" />
            {TEAM_GROWTH_NOTE}
            <span className="h-px flex-1 bg-border dark:bg-white/10" />
          </p>
          {/* Cards centralizados: novos membros entram em constants/team.ts */}
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="w-full max-w-[320px]">
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
