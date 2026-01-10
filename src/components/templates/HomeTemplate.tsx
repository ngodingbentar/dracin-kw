import { TheaterGroup } from "@/types";
import { Hero } from "@/components/organisms/Hero";
import { TheaterSection } from "@/components/organisms/TheaterSection";

interface HomeTemplateProps {
  groups: TheaterGroup[];
}

export function HomeTemplate({ groups }: HomeTemplateProps) {
  const featuredDrama = groups[0]?.contentInfos[0];
  console.log("groups", groups);

  return (
    <main className="min-h-screen bg-black pb-20">
      <Hero featured={featuredDrama} />

      <div className="container mx-auto -mt-20 relative z-10 space-y-8 pl-4 lg:pl-0">
        {groups.map((group) => (
          <TheaterSection key={group.groupId} group={group} />
        ))}
      </div>
    </main>
  );
}
