import { api } from "@/services/api";
import { HomeTemplate } from "@/components/templates/HomeTemplate";

export default async function Home() {
  try {
    const theaters = await api.getTheaters();
    return <HomeTemplate groups={theaters} />;
  } catch (error) {
    console.error("Failed to fetch theaters:", error);
    return (
      <div className="flex h-[50vh] items-center justify-center text-white">
        <p>Gagal memuat data. Silakan coba lagi nanti.</p>
      </div>
    );
  }
}
