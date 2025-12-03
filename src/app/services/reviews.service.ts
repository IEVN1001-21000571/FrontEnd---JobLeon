import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReviewsService {
  private apiUrl = 'http://localhost:5000/api';
  private http = inject(HttpClient);

  getPublicProfile(profileId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/public-profile/${profileId}`);
  }

  getReviews(profileId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reviews/${profileId}`);
  }

  addReview(reviewData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/reviews`, reviewData);
  }
}