import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = false;

  setLoggedIn(value: boolean) {
    this.loggedIn = value;
  }

  logout() {
    this.loggedIn = false;
    // Optionally clear token or other session info
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }
}
