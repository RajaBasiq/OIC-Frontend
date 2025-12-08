import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private router: Router) {}
  canActivate(): boolean 
  {
    if (isPlatformBrowser(this.platformId)) 
    {
      const token = localStorage.getItem('token');
      if (!token) 
      {
        this.router.navigate(['/login']);  // redirect to login
        return false;
      }
      return true; // allow route
    }
    return false;
  }
}
