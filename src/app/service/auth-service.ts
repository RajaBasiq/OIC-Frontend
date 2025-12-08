import { Injectable, Inject, PLATFORM_ID  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { jwtDecode } from "jwt-decode";
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/api/users`;

  constructor(@Inject(PLATFORM_ID) private platformId: Object,private http: HttpClient, private router: Router) {}

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  handleLoginSuccess(res: any) {
    if (isPlatformBrowser(this.platformId)) 
    {
      localStorage.setItem('token', res.token.accessToken);
      this.router.navigate(['/students']);
    }
    return null;
  }

logout() {
  if (isPlatformBrowser(this.platformId)) 
  {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
  return null;
}

  isLoggedIn() {
    if (isPlatformBrowser(this.platformId)) 
    {
      return !!localStorage.getItem('token');
    }
    return null;
  }
    getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    return decoded["role"] || null; // backend assigns ClaimTypes.Role
  }
  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) 
    {
      return localStorage.getItem('token');
    }
    return null;
  }
    isInRole(role: string): boolean {
    return this.getUserRole() === role;
  }
  getUsername(): string {
  if (isPlatformBrowser(this.platformId)) 
  {
    const token = localStorage.getItem('token');
    if (!token) return "";

    const decoded: any = jwtDecode(token);
    return decoded['name'] || decoded['unique_name'] || decoded['sub'] || null;
  }
    return "";
  }
}
