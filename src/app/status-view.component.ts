import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ReservationService } from './reservation.service';
@Component({
  selector: 'app-status-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-view.component.html',
  styleUrls: ['./status-view.component.scss']
})
export class StatusViewComponent {
phoneNumber: string | null = null;
reservation = {
    date: '',
    fromCity: '',
    toCity: '',
    numPassengers: 0,
    status: ''
  };
  constructor(private route: ActivatedRoute,private reservationService: ReservationService) {}
ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.phoneNumber = params['phone'];
      this.reservationService.getReservations().subscribe((res: any) => {
      const matchingReservation = res.find((r: any) => r.phoneNumber === this.phoneNumber);
    if (matchingReservation) {
      this.reservation = matchingReservation;
    } else {
      console.warn('No reservation found for phone number:', this.phoneNumber);
    }

    });
    });
  }

 
}
