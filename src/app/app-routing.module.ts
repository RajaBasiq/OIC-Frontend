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
import { LoginComponent } from './components/auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { LogoutComponent } from './components/auth/logout/logout.component';
import { RoleGuard } from './guards/role.guard';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';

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
      { path: 'students', component: StudentListViewComponent, canActivate: [AuthGuard] },
      { path: 'library', component: CreateLibraryComponent , canActivate: [AuthGuard,RoleGuard],data: { role: 'libraryadmin' }},
      { path: 'library/:id', component: CreateLibraryComponent , canActivate: [AuthGuard,RoleGuard],data: { role: 'libraryadmin' }},
      { path: 'libraries', component: LibraryListViewComponent , canActivate: [AuthGuard]},
      { path: 'hostels', component: HostelListViewComponent , canActivate: [AuthGuard]},
      { path: 'hostel', component: CreateHostelComponent , canActivate: [AuthGuard,RoleGuard],data: { role: 'hosteladmin' }},
      { path: 'hostel/:id', component: CreateHostelComponent , canActivate: [AuthGuard,RoleGuard],data: { role: 'hosteladmin' }},
      { path: 'logout', component: LogoutComponent , canActivate: [AuthGuard]},
      { path: 'updatestudent/:id', component: UpdateStudentDetailsComponent , canActivate: [AuthGuard,RoleGuard],data: { role: 'admin' }},
    ]
  },
  {
    path: '', component: GeneralLayoutComponent, 
    children: [
      { path: 'onboarding', component: OICFlowComponent },
      { path: 'login', component: LoginComponent },
      { path: 'unauthorized', component: UnauthorizedComponent },
    ]
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
