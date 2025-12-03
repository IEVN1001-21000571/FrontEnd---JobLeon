import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProfessionalResult {
  id: number;
  user_id: number;
  name: string;
  category: string;
  photo_url: string;
  description: string;
  rating: number;
  is_verified: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private apiUrl = 'http://localhost:5000/api';
  private http = inject(HttpClient);

  // Método para buscar con filtros
  searchPros(categoryId: string | null, minRating: number): Observable<ProfessionalResult[]> {
    let params = new HttpParams();
    
    if (categoryId) {
      params = params.set('category', categoryId);
    }
    if (minRating > 0) {
      params = params.set('min_rating', minRating.toString());
    }

    return this.http.get<ProfessionalResult[]>(`${this.apiUrl}/search`, { params });
  }
}