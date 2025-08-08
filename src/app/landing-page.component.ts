import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
// ...existing code...
import { ReservationPopupComponent } from './reservation-popup.component';
import { Router } from '@angular/router';
@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, ReservationPopupComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {
  constructor(private router: Router) {}
  isCurrentMonth(): boolean {
    const today = new Date();
    return (
      this.currentYear === today.getFullYear() &&
      this.currentMonth === today.getMonth()
    );
  }
  isPastDate(day: number | null): boolean {
    if (!day) return true;
    const today = new Date();
    const date = new Date(this.currentYear, this.currentMonth, day);
    // Only disable if date is before today and in current month/year
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  }
  waitingListCount = 0;
  liveReservationCount = 0;
  bestOfferFare = 4999;
  selectedDate: number | null = null;
  showPopup = false;

  // Calendar state
  currentMonth: number = new Date().getMonth();
  currentYear: number = new Date().getFullYear();
  weeks: (number | null)[][] = [];

  ngOnInit() {
    this.generateCalendar();
  }

  generateCalendar() {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const calendarDays: (number | null)[] = [];
    // Fill initial empty days
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(null);
    }
    // Fill actual days
    for (let d = 1; d <= daysInMonth; d++) {
      calendarDays.push(d);
    }
    // Fill trailing empty days to complete the last week
    while (calendarDays.length % 7 !== 0) {
      calendarDays.push(null);
    }
    // Split into weeks
    this.weeks = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      this.weeks.push(calendarDays.slice(i, i + 7));
    }
  }

  prevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }

  openReservationPopup(date: number | null) {
    if (date) {
      this.selectedDate = date;
      this.showPopup = true;
    }
  }

  closePopup() {
    this.showPopup = false;
    this.selectedDate = null;
  }
   navigateToVisa() {
    this.router.navigate(['/visa']);
  }

}
