import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class StatusService {
  private apiUrl = `${environment.apiBaseUrl}/Status`;

  constructor(private http: HttpClient) {}

  getStatusHistory(reservationId: number) {
    return this.http.get(`${this.apiUrl}/${reservationId}`);
  }
}
