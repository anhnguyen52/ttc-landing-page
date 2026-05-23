import { Component } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faHospital, faUserNurse, faGraduationCap, faShieldHalved, faPhone, faUsers } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.css'
})
export class MainPageComponent {
  faHospital = faHospital;
  faUserNurse = faUserNurse;
  faGraduationCap = faGraduationCap;
  faShieldHalved = faShieldHalved;
  faPhone = faPhone;
  faUsers = faUsers

  constructor(library: FaIconLibrary) {
    library.addIcons(faHospital, faUserNurse, faGraduationCap, faShieldHalved,  faPhone);
  }
}
