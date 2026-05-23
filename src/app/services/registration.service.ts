import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RegistrationForm {
  hoTen: string;
  soDienThoai: string;
  email: string;
  noiCongTac: string;
  cauHoi?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  // Dán URL Apps Script của bạn vào đây
  private readonly SHEET_URL = 'https://script.google.com/macros/s/AKfycbxG9ORjRSagTJyLO5lCAvJYXW7X7_F2g34pQibGuWEPM-j5ag-YvniMs0rYTChyO67t/exec';

  constructor(private http: HttpClient) {}

  submit(formData: RegistrationForm): Observable<any> {
    return this.http.post(this.SHEET_URL, formData, {
      headers: new HttpHeaders({ 'Content-Type': 'text/plain' }),
    });
  }
}