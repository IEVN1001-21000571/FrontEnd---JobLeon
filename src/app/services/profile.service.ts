import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:5000/api';
  private http = inject(HttpClient);

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/categories`);
  }

  getProfile(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile/${userId}`);
  }

  saveProfile(userId: number, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/profile/${userId}`, data);
  }

  deletePortfolioImage(imageId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/portfolio/${imageId}`);
  }
}