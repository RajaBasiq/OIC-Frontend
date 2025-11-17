import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from './navigation/navigation.component';
import { MasterLayoutComponent } from './master-layout/master-layout.component';
import { GeneralLayoutComponent } from './general-layout/general-layout.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    NavigationComponent,
    MasterLayoutComponent,
    GeneralLayoutComponent
  ],
  imports: [
    CommonModule
    ,RouterModule
  ],
  exports: [
    RouterModule,
  ]
})
export class CoreModule { }
