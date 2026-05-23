import { Component } from '@angular/core';
import { faVideo, faBuildingCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistrationService } from '../../../services/registration.service';
@Component({
  selector: 'app-detail-course',
  templateUrl: './detail-course.component.html',
  styleUrl: './detail-course.component.css'
})
export class DetailCourseComponent {
  activeTab: number = 0;   // Tab mặc định là "Giới thiệu"
  faVideo = faVideo;
  faBuildingCircleCheck = faBuildingCircleCheck;
  // Danh sách tab
  tabs = [
    { id: 0, name: 'Giới thiệu' },
    { id: 1, name: 'Nội dung' },
    { id: 2, name: 'Giảng viên' },
  ];

  switchTab(tabIndex: number) {
    this.activeTab = tabIndex;
  }

  form: FormGroup;
  isLoading = false;
  submitStatus: 'idle' | 'success' | 'error' = 'idle';

  constructor(
    private fb: FormBuilder,
    private registrationService: RegistrationService
  ) {
    this.form = this.fb.group({
      hoTen:        ['', Validators.required],
      soDienThoai:  ['', Validators.required],
      email:        ['', [Validators.required, Validators.email]],
      noiCongTac:   ['', Validators.required],
      cauHoi:       ['']
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.submitStatus = 'idle';

    this.registrationService.submit(this.form.value).subscribe({
      next: () => {
        this.submitStatus = 'success';
        this.form.reset();
        this.isLoading = false;
      },
      error: () => {
        this.submitStatus = 'error';
        this.isLoading = false;
      }
    });
  }

}
