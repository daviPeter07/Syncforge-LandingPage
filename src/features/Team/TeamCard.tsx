import Image from "next/image";
import type { TeamMember } from "@/types/team";
import { SocialIcons } from "./SocialIcons";

const SLOT_CLASS = "flex h-full flex-col overflow-hidden rounded-3xl";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article
      className={`${SLOT_CLASS} group border border-border/60 bg-card/70 dark:border-white/10`}
    >
      <div className="relative aspect-4/5 overflow-hidden">
        <Image
          src={member.image || "/placeholder.svg"}
          alt={`Foto de ${member.name}`}
          fill
          sizes="320px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            {member.name}
          </h3>
          <p className="text-sm text-muted-foreground">{member.role}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {member.bio}
        </p>
        <div className="mt-auto">
          <SocialIcons socials={member.socials} memberName={member.name} />
        </div>
      </div>
    </article>
  );
}
