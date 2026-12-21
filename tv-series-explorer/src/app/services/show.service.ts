import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Episode, SearchResult, Show } from '../models/show';

@Injectable({ providedIn: 'root' })
export class ShowService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.tvmaze.com';

  getAllShows() {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`);
  }

  getShowById(id: number) {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }

  searchShows(name: string) {
    return this.http.get<SearchResult[]>(`${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`);
  }

  getEpisodesByShowId(id: number) {
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}