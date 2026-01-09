import { api } from "@/services/api";
import { DramaDetailView } from "@/components/organisms/DramaDetailView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DramaPage({ params }: PageProps) {
  const { id } = await params;
  try {
    const detail = await api.getEpisodes(id);
    return <DramaDetailView detail={detail} />;
  } catch (error) {
    console.error("Failed to fetch drama details:", error);
    return (
      <div className="flex h-screen items-center justify-center text-white">
        <p>Gagal memuat drama. Silakan coba lagi.</p>
      </div>
    );
  }
}
