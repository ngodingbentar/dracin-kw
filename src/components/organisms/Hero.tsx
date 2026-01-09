import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import { Drama } from "@/types";

interface HeroProps {
  featured: Drama;
}

export function Hero({ featured }: HeroProps) {
  if (!featured) return null;

  return (
    <section className="relative h-[60vh] w-full overflow-hidden md:h-[70vh] lg:h-[80vh]">
      <div className="absolute inset-0">
        <Image
          src={featured.shortPlayCover}
          alt={featured.shortPlayName}
          fill
          className="object-cover opacity-60"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent" />
      </div>

      <div className="container relative mx-auto flex h-full flex-col justify-center px-4 md:px-6">
        <div className="max-w-2xl space-y-4">
          {featured.isNewLabel && (
            <span className="inline-block rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
              HOT
            </span>
          )}
          <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-5xl xl:text-6xl/none">
            {featured.shortPlayName}
          </h1>
          <p className="max-w-[600px] text-gray-300 md:text-xl line-clamp-3">
            {featured.shortPlayLabels
              ? (Array.isArray(featured.shortPlayLabels)
                ? featured.shortPlayLabels.join(" • ")
                : featured.shortPlayLabels)
              : "Drama Seru Menanti Anda"}
          </p>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button size="lg" className="bg-red-600 text-white hover:bg-red-700">
              <Link href={`/drama/${featured.shortPlayId}`}>
                Tonton Sekarang
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        {[1, 2, 3, 4].map((_, i) => (
          <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-white w-4' : 'bg-gray-500'}`} />
        ))}
      </div>
    </section>
  );
}
