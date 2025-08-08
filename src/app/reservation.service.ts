import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private apiUrl = `${environment.apiBaseUrl}/Reservation`;

  constructor(private http: HttpClient) {}

  getReservations() {
    return this.http.get(this.apiUrl);
  }

  createReservation(reservation: any) {
    return this.http.post(this.apiUrl, reservation);
  }

  updateStatus(id: number, status: string) {
    debugger
    return this.http.put(`${this.apiUrl}/${id}/status`, { status });
  }
}
