import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page.component';
import { StatusViewComponent } from './status-view.component';
import { AdminPageComponent } from './admin-page.component';
import { LoginPageComponent } from './login-page.component';
import { AuthGuard } from './auth.guard';
import { VisaService } from './visa-service';

export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'login', component: LoginPageComponent },
  { path: 'admin', component: AdminPageComponent, canActivate: [AuthGuard] },
  { path: 'status', component: StatusViewComponent },
  { path: 'visa', component: VisaService },
  { path: '**', redirectTo: 'login' }
];
