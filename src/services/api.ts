import { TheaterGroup, ForYouResponse, SearchResponse, DramaDetail } from '@/types';

const BASE_URL = process.env.BASE_URL;

async function fetchAPI<T>(endpoint: string, params: Record<string, string | number> = {}): Promise<T> {
  if (!BASE_URL) {
    throw new Error("BASE_URL is not defined in environment variables");
  }
  const url = new URL(`${BASE_URL}${endpoint}`);
  Object.keys(params).forEach(key => url.searchParams.append(key, String(params[key])));

  const res = await fetch(url.toString(), {
    headers: {
      'Content-Type': 'application/json',
    },
    next: { revalidate: 3600 }
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.statusText}`);
  }

  return res.json();
}

export const api = {
  getTheaters: () => fetchAPI<TheaterGroup[]>('/theaters'),
  getForYou: (page: number = 1) => fetchAPI<ForYouResponse>('/foryou', { page }),
  search: (query: string) => fetchAPI<SearchResponse>('/search', { query }),
  getEpisodes: (shortPlayId: string) => fetchAPI<DramaDetail>('/allepisode', { shortPlayId }),
};
