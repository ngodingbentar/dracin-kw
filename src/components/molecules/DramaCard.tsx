import Image from "next/image";
import Link from "next/link";
import { Drama } from "@/types";
import { cn } from "@/lib/utils";

interface DramaCardProps {
  drama: Drama;
  className?: string;
  layout?: "vertical" | "horizontal";
}

export function DramaCard({ drama, className, layout = "vertical" }: DramaCardProps) {
  console.log("drama", drama);
  return (
    <Link
      href={`/drama/${drama.shortPlayId}`}
      className={cn("group relative block overflow-hidden rounded-lg", className)}
    >
      <div className={cn("relative aspect-[3/4] w-full overflow-hidden bg-gray-900", {
        "aspect-video": layout === "horizontal"
      })}>
        <Image
          src={drama.shortPlayCover}
          alt={drama.shortPlayName}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          unoptimized
        />

        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {drama.isNewLabel && (
          <span className="absolute left-2 top-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
            BARU
          </span>
        )}

        {drama.heatScoreShow && (
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] text-gray-300">
            <span>🔥 {drama.heatScoreShow}</span>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-red-500 transition-colors">
          {drama.shortPlayName}
        </h3>
        {drama.labelArray && drama.labelArray.length > 0 && (
          <p className="mt-1 line-clamp-1 text-xs text-gray-400">
            {drama.labelArray.slice(0, 2).join(" • ")}
          </p>
        )}
      </div>
    </Link>
  );
}
