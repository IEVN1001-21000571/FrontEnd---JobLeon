import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfesionalService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) { }

  getReputation(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/professional/reputation/${userId}`);
  }
}