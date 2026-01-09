import { api } from "@/services/api";
import { SearchView } from "@/components/organisms/SearchView";

interface SearchPageProps {
  searchParams: Promise<{ query?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { query } = await searchParams;

  if (!query) {
    return (
      <div className="container mx-auto py-8 text-center text-white">
        <p>Silakan cari drama favorit Anda.</p>
      </div>
    );
  }

  try {
    const results = await api.search(query);
    return <SearchView query={query} results={results} />;
  } catch (error) {
    console.error("Search failed:", error);
    return (
      <div className="container mx-auto py-8 text-center text-white">
        <p>Gagal mencari drama. Silakan coba lagi.</p>
      </div>
    );
  }
}
