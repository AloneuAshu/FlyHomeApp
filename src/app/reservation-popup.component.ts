import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from './reservation.service';

@Component({
  selector: 'app-reservation-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-popup.component.html',
  styleUrls: ['./reservation-popup.component.scss']
})
export class ReservationPopupComponent {
  constructor(private router: Router, private reservationService: ReservationService) {}

  goToStatus() {
    this.router.navigate(['/status'], { queryParams: { phone: this.phoneNumber } });

    this.closePopup.emit();
  }

  phoneExistsInDb = false;

  checkPhoneNumber() {
    // Example: fetch reservations and check if phone exists
    this.reservationService.getReservations().subscribe((res: any) => {
      debugger
      this.phoneExistsInDb = res.some((r: any) => r.phoneNumber === this.phoneNumber);
    });
  }

  @Input() selectedDate: number | null = null;
  @Input() show: boolean = false;
  @Output() closePopup = new EventEmitter<void>();
  fromCity = '';
  toCity = '';
  numPassengers = 1;
  phoneNumber = '';
  userName = '';

  closePopupHandler() {
    this.closePopup.emit();
  }

  submitReservation() {
    // Format date as 'YYYY-MM-DD' for backend
    let formattedDate = null;
    if (this.selectedDate) {
      const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
      const day = this.selectedDate.toString().padStart(2, '0');
      formattedDate = `${new Date().getFullYear()}-${month}-${day}`;
    }
    const reservation = {
      UserName: this.userName,
      PhoneNumber: this.phoneNumber,
      Date: formattedDate,
      FromCity: this.fromCity,
      ToCity: this.toCity,
      NumPassengers: this.numPassengers,
      Status: 'pending' // Default status for new reservation
    };
    this.reservationService.createReservation(reservation).subscribe({
      next: () => {
        alert('Reservation submitted!');
        this.closePopup.emit();
      },
      error: () => {
        alert('Failed to submit reservation.');
      }
    });
  }
}
