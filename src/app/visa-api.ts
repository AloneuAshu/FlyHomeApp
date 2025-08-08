import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class VisaApi {
  private apiUrl = `${environment.apiBaseUrl}/visa`;

  constructor(private http: HttpClient) { }

  submitVisa(visa: any) {
    debugger
    return this.http.post(this.apiUrl, visa);
  }
  getVisa() {
    return this.http.get(this.apiUrl);
  }
}
