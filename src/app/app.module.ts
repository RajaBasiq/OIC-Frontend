import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OICFlowComponent } from './components/oic-flow/oic-flow.component';
import { StudentInfoComponent } from './components/student-info/student-info.component';
import { GuardianInfoComponent } from './components/guardian-info/guardian-info.component';
import { EducationInfoComponent } from './components/education-info/education-info.component';
import { LibraryInfoComponent } from './components/library-info/library-info.component';
import { HostelInfoComponent } from './components/hostel-info/hostel-info.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ListViewComponent } from './components/list-view/list-view.component';
import { StudentListViewComponent } from './components/student-list-view/student-list-view.component';
import { CreateLibraryComponent } from './components/library/create-library/create-library.component';
import { CreateHostelComponent } from './components/hostel/create-hostel/create-hostel.component';
import { LibraryListViewComponent } from './components/library/library-list-view/library-list-view.component';
import { HostelListViewComponent } from './components/hostel/hostel-list-view/hostel-list-view.component';
import { SharedModule } from './shared/shared.module';
import { RouterModule } from '@angular/router';
import { CoreModule } from './core/core.module';
import { UpdateStudentDetailsComponent } from './components/student/update-student-details/update-student-details.component';
import { LoginComponent } from './components/auth/login/login.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { LogoutComponent } from './components/auth/logout/logout.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';

@NgModule({
  declarations: [
    AppComponent,
    OICFlowComponent,
    StudentInfoComponent,
    GuardianInfoComponent,
    EducationInfoComponent,
    LibraryInfoComponent,
    HostelInfoComponent,
    HeaderComponent,
    FooterComponent,
    ListViewComponent,
    StudentListViewComponent,
    CreateLibraryComponent,
    CreateHostelComponent,
    LibraryListViewComponent,
    HostelListViewComponent,
    UpdateStudentDetailsComponent,
    LoginComponent,
    LogoutComponent,
    UnauthorizedComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    CoreModule,
    RouterModule,
    HttpClientModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
