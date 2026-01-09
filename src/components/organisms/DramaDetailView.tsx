"use client";

import { useMemo, useState } from "react";
import { DramaDetail, Episode } from "@/types";
import { Button } from "@/components/atoms/Button";
import Image from "next/image";
import { Heart, Share2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface DramaDetailViewProps {
  detail: DramaDetail;
}

export function DramaDetailView({ detail }: DramaDetailViewProps) {
  const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);
  const [showMobileEpisodes, setShowMobileEpisodes] = useState(false);

  const sortedEpisodes = useMemo(() => {
    return [...detail.shortPlayEpisodeInfos].sort((a, b) => a.episodeNo - b.episodeNo);
  }, [detail.shortPlayEpisodeInfos]);

  const currentEpisode = sortedEpisodes[currentEpisodeIndex];

  return (
    <div className="bg-black min-h-screen text-white pt-16 flex flex-col md:flex-row md:h-screen md:overflow-hidden">
      <div className="w-full md:flex-1 flex flex-col items-center justify-center bg-zinc-900 relative">
        <Link href="/" className="absolute top-4 left-4 z-10 md:hidden bg-black/50 p-2 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="relative w-full aspect-[9/16] md:aspect-auto md:h-full max-h-[80vh] md:max-h-full">
          {currentEpisode ? (
            <video
              key={currentEpisode.playVoucher}
              src={currentEpisode.playVoucher}
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
            />
          ) : (
            <div className="flex items-center justify-center h-full">Episode tidak tersedia</div>
          )}
        </div>
      </div>

      <div className="w-full md:w-[400px] flex flex-col border-l border-zinc-800 bg-zinc-950 h-auto md:h-full relative z-20">
        <div className="p-4 border-b border-zinc-800">
          <h1 className="text-lg font-bold line-clamp-2">{detail.shortPlayName}</h1>
          <p className="text-sm text-gray-400 mt-1">Episode {currentEpisode?.episodeNo}</p>

          <div className="flex items-center gap-4 mt-4">
            <Button variant="ghost" size="sm" className="gap-2 px-0 hover:bg-transparent hover:text-red-500">
              <Heart className="w-5 h-5" /> Suka
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 px-0 hover:bg-transparent hover:text-blue-500">
              <Share2 className="w-5 h-5" /> Bagikan
            </Button>
          </div>
        </div>

        {/* Desktop List: Always visible, hidden on mobile */}
        <div className="hidden md:flex flex-1 flex-col overflow-y-auto p-4 custom-scrollbar">
          <div className="mb-4 flex justify-between items-center text-sm text-gray-400">
            <span>Daftar Episode ({detail.totalEpisode})</span>
          </div>
          <EpisodeGrid
            episodes={sortedEpisodes}
            currentIndex={currentEpisodeIndex}
            onSelect={setCurrentEpisodeIndex}
          />
        </div>

        {/* Mobile: "All Episodes" Trigger */}
        <div className="md:hidden p-4 border-b border-zinc-800" onClick={() => setShowMobileEpisodes(true)}>
          <div className="flex items-center justify-between text-sm text-gray-300 bg-zinc-900 p-3 rounded cursor-pointer active:bg-zinc-800">
            <span>Daftar Episode ({detail.totalEpisode})</span>
            <span className="text-xs text-red-500 font-semibold">Semua Episode &gt;</span>
          </div>
        </div>

        <div className="p-4 border-t border-zinc-800">
          <h3 className="text-sm font-bold mb-2">Sinopsis</h3>
          <p className="text-xs text-gray-400 line-clamp-3">
            {detail.shotIntroduce || "Tidak ada deskripsi."}
          </p>
        </div>
      </div>

      {/* Mobile Drawer/Sheet */}
      {showMobileEpisodes && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileEpisodes(false)}
          />

          {/* Sheet */}
          <div className="absolute bottom-0 left-0 right-0 bg-zinc-950 rounded-t-2xl max-h-[70vh] flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
              <h3 className="font-bold">Pilih Episode</h3>
              <button onClick={() => setShowMobileEpisodes(false)} className="text-gray-400 p-1">
                Tutup
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <EpisodeGrid
                episodes={sortedEpisodes}
                currentIndex={currentEpisodeIndex}
                onSelect={(idx) => {
                  setCurrentEpisodeIndex(idx);
                  setShowMobileEpisodes(false);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EpisodeGrid({ episodes, currentIndex, onSelect }: {
  episodes: Episode[],
  currentIndex: number,
  onSelect: (index: number) => void
}) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {episodes.map((ep, idx) => (
        <button
          key={ep.episodeId}
          onClick={() => onSelect(idx)}
          className={cn(
            "flex items-center justify-center aspect-square rounded text-sm font-medium transition-colors relative",
            currentIndex === idx
              ? "bg-red-600 text-white"
              : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
          )}
        >
          {ep.episodeNo}
          {ep.isLock && (
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-yellow-500 rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
