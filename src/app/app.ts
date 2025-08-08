// ...existing imports...
import { bootstrapApplication } from '@angular/platform-browser';
import { LandingPageComponent } from './landing-page.component';
import { routes } from './app.routes';
import { provideRouter } from '@angular/router';

bootstrapApplication(LandingPageComponent, {
  providers: [provideRouter(routes)]
});
