export interface Drama {
  id?: string | null;
  shortPlayId: string;
  shortPlayLibraryId: string;
  shortPlayName: string;
  shortPlayCover: string;
  shortPlayLabels?: string;
  labelArray?: string[];
  heatScore?: number;
  heatScoreShow?: string;
  totalReserveNum?: string;
  publishTime?: number;
  isReserve?: number;
  contentModel?: number | null;
  isNewLabel?: boolean;
  popularityValue?: null;
  type?: null;
  labelNames?: string;
  labelNameList?: string[];
  starMessage?: string;
  formatHeatScore?: string;
  introduction?: string;
  totalEpisode?: number;
}

export interface TheaterGroup {
  contentType: number;
  groupId: string;
  contentName: string;
  contentModel: number;
  contentInfos: Drama[];
}

export interface ForYouResponse {
  contentType: number;
  groupId: string;
  contentName: string;
  contentModel: number;
  contentInfos: Drama[];
  completed?: boolean;
}

export interface SearchResult {
  id: string | null;
  shortPlayId: string;
  shortPlayName: string;
  shortPlayCover: string;
  heatScore?: number;
  formatHeatScore?: string;
  starMessage?: string;
  labelNameList?: string[];
}

export interface SearchResponse {
  searchCodeSearchResult: SearchResult[];
  total: number;
}

export interface Episode {
  episodeId: string;
  episodeNo: number;
  episodeCover: string;
  playVoucher: string; // Video URL
  playClarity: string;
  isLock: boolean;
  isVip: boolean;
}

export interface DramaDetail {
  shortPlayId: string;
  shortPlayName: string;
  shortPlayCover: string;
  shortPlayLabels: string[];
  shotIntroduce: string;
  totalEpisode: number;
  shortPlayEpisodeInfos: Episode[];
}
