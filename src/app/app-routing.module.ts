import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './components/landingpage/main-page/main-page.component';
import { DetailCourseComponent } from './components/landingpage/detail-course/detail-course.component';

const routes: Routes = [
  {path: '', component : MainPageComponent},
  {path: 'detail-course', component: DetailCourseComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
