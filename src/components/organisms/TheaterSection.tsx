import { Drama, TheaterGroup } from "@/types";
import { DramaCard } from "@/components/molecules/DramaCard";
import { Button } from "@/components/atoms/Button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface TheaterSectionProps {
  group: TheaterGroup;
}

export function TheaterSection({ group }: TheaterSectionProps) {
  return (
    <section className="py-6 space-y-4">
      <div className="flex items-center justify-between px-4 md:px-0">
        <h2 className="text-xl font-bold text-white md:text-2xl">
          {group.contentName}
        </h2>
        <Link href="#" className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
          Semua <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-3 px-4 md:grid-cols-4 md:gap-4 md:px-0 lg:grid-cols-6">
        {group.contentInfos.slice(0, 6).map((drama) => (
          <DramaCard key={drama.shortPlayId} drama={drama} />
        ))}
      </div>
    </section>
  );
}
