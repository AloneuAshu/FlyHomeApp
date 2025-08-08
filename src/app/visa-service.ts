import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VisaApi } from './visa-api';

@Component({
  selector: 'app-visa-service',
   imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './visa-service.html',
  styleUrl: './visa-service.scss'
})
export class VisaService {
  visaForm: FormGroup;
 
  constructor(private fb: FormBuilder,private visaService: VisaApi) {
     this.visaForm = this.fb.group({
    name: [''],
     passportNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{1,2}[0-9]{6,9}$/)]],
  email: ['', [Validators.required, Validators.email]],
    university: [''],
    companyName: [''],
    destination: [''],
    documents: [[]], 
  });

  }
 activePopup: string | null = null;

  openPopup(type: string) {
    this.activePopup = type;
  }

  closePopup() {
    this.activePopup = null;
  }

  getPopupTitle(): string {
    switch (this.activePopup) {
      case 'student': return 'Apply for Student Visa';
      case 'business': return 'Apply for Business Visa';
      case 'tourist': return 'Apply for Tourist Visa';
      default: return '';
    }
  }
   onFileChange(event: any) {
    const files = event.target.files;
    const fileArray: string[] = [];

    Array.from(files as File[]).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        fileArray.push(base64);
        this.visaForm.patchValue({ documents: fileArray });
      };
      reader.readAsDataURL(file);
    });
  }

  submitForm() {
    console.log('Form Data:', this.visaForm.value);

    this.visaService.submitVisa(this.visaForm.value).subscribe(
      response => {
       alert('✅ Data saved successfully!');
        this.resetForm();
        
      },
      error => {
        console.error('Error submitting visa:', error);
      }
    );
      
  this.closePopup();

  }
 resetForm() {
   this.visaForm.reset({
    name: '',
    passportNumber: '',
    email: '',
    university: '',
    companyName: '',
    destination: '',
    documents: []
  });
}

}