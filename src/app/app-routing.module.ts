import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OICFlowComponent } from './components/oic-flow/oic-flow.component';
import { StudentListViewComponent } from './components/student-list-view/student-list-view.component';
import { create } from 'domain';
import { CreateLibraryComponent } from './components/library/create-library/create-library.component';
import { CreateHostelComponent } from './components/hostel/create-hostel/create-hostel.component';
import { LibraryListViewComponent } from './components/library/library-list-view/library-list-view.component';
import { HostelListViewComponent } from './components/hostel/hostel-list-view/hostel-list-view.component';
import { MasterLayoutComponent } from './core/master-layout/master-layout.component';
import { GeneralLayoutComponent } from './core/general-layout/general-layout.component';
import { UpdateStudentDetailsComponent } from './components/student/update-student-details/update-student-details.component';

const routes: Routes = [
  // { path: '', component: OICFlowComponent },
  // {path: 'students', component: StudentListViewComponent},
  // {path: 'library', component: CreateLibraryComponent},
  // {path: 'libraries', component: LibraryListViewComponent},
  // {path: 'hostels', component: HostelListViewComponent},
  // {path: 'hostel', component: CreateHostelComponent}

  // ,
  {
    path: '', 
    component: MasterLayoutComponent,
    children: [
      { path: 'students', component: StudentListViewComponent },
      { path: 'library', component: CreateLibraryComponent },
      { path: 'library/:id', component: CreateLibraryComponent },
      { path: 'libraries', component: LibraryListViewComponent },
      { path: 'hostels', component: HostelListViewComponent },
      { path: 'hostel', component: CreateHostelComponent },
      { path: 'hostel/:id', component: CreateHostelComponent },
      { path: 'updatestudent/:id', component: UpdateStudentDetailsComponent },
    ]
  },
  {
    path: '', component: GeneralLayoutComponent, 
    children: [
      { path: 'onboarding', component: OICFlowComponent },
    ]
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
