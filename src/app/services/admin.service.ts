import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/admin';
  
  private getHeaders(): HttpHeaders {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = user.token || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

createAdmin(adminData: any): Observable<any> {
  return this.http.post('http://localhost:5000/api/register', adminData);
}

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users`, { headers: this.getHeaders() });
  }

  toggleUserStatus(userId: number, isActive: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${userId}/status`, { is_active: isActive }, { headers: this.getHeaders() });
  }

  getReviews(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reviews`, { headers: this.getHeaders() });
  }

  toggleReviewVisibility(reviewId: number, isVisible: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}/reviews/${reviewId}/visibility`, { is_visible: isVisible }, { headers: this.getHeaders() });
  }

  getFaqs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/faqs`, { headers: this.getHeaders() });
  }

  addFaq(question: string, answer: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/faqs`, { question, answer }, { headers: this.getHeaders() });
  }
}