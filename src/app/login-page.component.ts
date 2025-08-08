import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from './admin.service';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  username = '';
  password = '';
  error = '';

  constructor(private adminService: AdminService, private router: Router,private auth: AuthService) {}

  login() {
    this.adminService.login(this.username, this.password).subscribe({
      next: () => {
        this.auth.setLoggedIn(true);
        this.router.navigate(['/admin']);
      },
      error: () => {
        this.error = 'Invalid credentials';
      }
    });
  }
}
