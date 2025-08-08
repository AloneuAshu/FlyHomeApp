import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from './reservation.service';
import { VisaApi } from './visa-api';
@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-page.component.html',
  styleUrls: ['./admin-page.component.scss']
})
export class AdminPageComponent {
  activeTab: string = 'reservations';

  reservations: any[] = [];
  visas: any[] = [];
  offers: any[] = [];

  searchTerm: string = '';
  pageSize = 5;
  currentPage = 1;

  constructor(private reservationService: ReservationService,private visa: VisaApi) {}

  ngOnInit() {
    this.loadReservations(); 
  }
setActiveTab(tab: string) {
  this.activeTab = tab;
  this.currentPage = 1;

  if (tab === 'reservations' && this.reservations.length === 0) {
    this.loadReservations();
  }
  if (tab === 'visa' && this.visas.length === 0) {
    this.loadVisaApplications();
  }
  if (tab === 'offers' && this.offers.length === 0){ 
    this.loadOffers();
  }
}

  // API calls
  loadReservations() {
    this.reservationService.getReservations().subscribe((res:any) => this.reservations = res);
    
  }

  loadVisaApplications() {
    this.visa.getVisa().subscribe((res:any) => this.visas = res);
  }

  loadOffers() {
    //this.reservationService.getOffers().subscribe((res:any) => this.offers = res);
  }

  // Filtering & Pagination
  get activeData() {
    const data = this.activeTab === 'visa' ? this.visas :
                 this.activeTab === 'offers' ? this.offers : this.reservations;
    if (!this.searchTerm.trim()) return data;

    const term = this.searchTerm.toLowerCase();
    debugger
    return data.filter(entry =>
      Object.values(entry).some(val => String(val).toLowerCase().includes(term))
    );
  }

  get pagedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.activeData.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.activeData.length / this.pageSize);
  }

  prevPage() { if (this.currentPage > 1) this.currentPage--; }
  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }

  // Export
  exportTable() {
    const headers = Object.keys(this.pagedData[0] || {});
    const rows = [headers];
    this.activeData.forEach(obj => {
      rows.push(headers.map(key => `"${String(obj[key]).replace(/"/g, '""')}"`));
    });
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.activeTab}.csv`;
    link.click();
  }

  // Status actions (only for reservation tab)
  approve(res: any) {
    res.status = 'approved';
    this.saveStatus(res);
    this.checkGroupFare(res.date);
  }

  reject(res: any) {
    res.status = 'rejected';
    this.saveStatus(res);
  }

  saveStatus(res: any) {
    this.reservationService.updateStatus(res.reservationId, res.status).subscribe({
      next: () => alert('Status updated!'),
      error: () => alert('Failed to update status.')
    });
  }

  checkGroupFare(date: string) {
    const approved = this.reservations.filter(r => r.date === date && r.status === 'approved');
    if (approved.length >= 20) {
      alert(`Group fare request sent for ${date}`);
    }
  }
 downloadBase64Document(base64Data: string, fileName: string) {
  const mimeMatch = base64Data.match(/^data:(.*?);base64,/);

  let mimeType = 'application/octet-stream'; // fallback
  let base64String = base64Data;

  if (mimeMatch) {
    mimeType = mimeMatch[1];
    base64String = base64Data.replace(/^data:.*;base64,/, '');
  } else {
    alert('Invalid base64 format — cannot determine MIME type.');
    return;
  }

  try {
    const byteCharacters = atob(base64String);
    const byteArray = new Uint8Array([...byteCharacters].map(c => c.charCodeAt(0)));
    const blob = new Blob([byteArray], { type: mimeType });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (error) {
    alert('Failed to convert base64 to file. Please check the format.');
  }
}

}
// export class AdminPageComponent {
//   activeTab: string = 'reservations';
// reservations: any[] = [];
//   visas: any[] = [];
//   offers: any[] = [];
//   // reservations = [
//   //   { date: '', fromCity: '', toCity: '', numPassengers: 0, phoneNumber: '', userName: '', status: '' },
//   // ];
//   searchTerm: string = '';
//   constructor(private reservationService: ReservationService,private visaService: VisaApi) {}

  

//   ngOnInit() {
//     this.reservationService.getReservations().subscribe((res: any) => {
//       debugger
//       this.reservations = res;
//     });
//   }
//   exportTable() {
//     const rows = [
//       ['Date', 'From', 'To', 'Passengers', 'Phone', 'Name', 'Status']
//     ];
//     this.filteredReservations.forEach(res => {
//       rows.push([
//         String(res.date),
//         String(res.fromCity),
//         String(res.toCity),
//         String(res.numPassengers),
//         String(res.phoneNumber),
//         String(res.userName),
//         String(res.status)
//       ]);
//     });
//     const csvContent = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.download = 'reservations.csv';
//     link.click();
//   }



//   // Pagination state
//   pageSize = 5;
//   currentPage = 1;
//   get totalPages() {
//     return Math.ceil(this.reservations.length / this.pageSize);
//   }
//   get filteredReservations() {
//     if (!this.searchTerm.trim()) return this.reservations;
//     const term = this.searchTerm.trim().toLowerCase();
//     return this.reservations.filter(res =>
//       Object.values(res).some(val =>
//         String(val).toLowerCase().includes(term)
//       )
//     );
//   }

//   get pagedReservations() {
//     const start = (this.currentPage - 1) * this.pageSize;
//     return this.filteredReservations.slice(start, start + this.pageSize);
//   }

//   prevPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//     }
//   }
//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//     }
//   }

//   approve(res: any) {
//     debugger
//     res.status = 'approved';
//     this.savestatus(res);
//     this.checkGroupFare(res.date);
//   }

//   reject(res: any) {
//     res.status = 'rejected';
//     this.savestatus(res);
//   }
//   savestatus(res: any) {
//     this.reservationService.updateStatus(res.reservationId, res.status.toString()).subscribe({
//       next: () => {
//         alert('Status updated successfully!');
//       },
//       error: () => {
//         alert('Failed to update status.');
//       }
//     });
//   }
//   checkGroupFare(date: string) {
//     const approvedCount = this.reservations.filter(r => r.date === date && r.status === 'approved').length;
//     if (approvedCount >= 20) {
//       alert('Group fare request sent to airline for date ' + date);
//     }
//   }

//    activeTabWithLoad(tab: string) {
//     this.activeTab = tab;
//     this.currentPage = 1;

//     if (tab === 'reservations') this.loadReservations();
//     else if (tab === 'visa') this.loadVisaApplications();
//     else if (tab === 'offers') this.loadOffers();
//   }
//  loadReservations() {
//     this.reservationService.getReservations().subscribe(res => this.reservations = res);
//   }
//  loadVisaApplications() {
//     this.visaService.getVisa().subscribe(res => this.visas = res);
//   }

//   loadOffers() {
//     //this.reservationService.getOffers().subscribe(res => this.offers = res);
//   }


// }
