"use client";

import { SearchResponse, Drama } from "@/types";
import { DramaCard } from "@/components/molecules/DramaCard";

interface SearchViewProps {
  query: string;
  results: SearchResponse;
}

export function SearchView({ query, results }: SearchViewProps) {

  const dramas: Drama[] = results.searchCodeSearchResult.map(item => ({
    shortPlayId: item.shortPlayId,
    shortPlayName: item.shortPlayName.replace(/<\/?em>/g, ""),
    shortPlayCover: item.shortPlayCover,
    heatScoreShow: item.formatHeatScore,
    shortPlayLibraryId: "",
    isNewLabel: false,
    labelArray: item.labelNameList
  }));

  return (
    <div className="container mx-auto min-h-screen py-8 px-4">
      <h1 className="text-2xl font-bold text-white mb-6">
        Hasil Pencarian: &quot;{query}&quot;
      </h1>

      {dramas.length === 0 ? (
        <div className="text-gray-400">Tidak ada hasil ditemukan.</div>
      ) : (
        <div className="grid grid-cols-3 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
          {dramas.map((drama) => (
            <DramaCard key={drama.shortPlayId} drama={drama} />
          ))}
        </div>
      )}
    </div>
  );
}
