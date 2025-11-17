import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { StudentInfo } from '../models/student-info';
import { Observable } from 'rxjs';
import { StudentOnboarding } from '../models/student-onboarding';
import { url } from 'inspector';
import { environment } from '../environment';
import { StudentOptimized } from '../models/student-optimized';
import { StudentDetails } from '../models/student-details';

@Injectable({
  providedIn: 'root'
})
// Specify the concrete type (StudentInfo) for the generic BaseCrudService
export class StudentService extends BaseService<StudentInfo> {
  // REQUIRED: Define the specific API URL for the StudentInfo entity
  protected apiUrl = '/api/student'; 

  // You can still add custom, non-generic methods specific to Students here:
  
  getStudentsByClass(className: string): Observable<StudentInfo[]> {
    console.log(`[Custom] GET: ${this.apiUrl}/class/${className}`);
    // return this.http.get<StudentInfo[]>(`${this.apiUrl}/class/${className}`);
    return new Observable(observer => {
        // Mock data response
        observer.next([]); 
        observer.complete();
    });
  }
  OnBoardStudent(requestDto: StudentOnboarding): Observable<StudentOnboarding> {
    const url = `${environment.apiUrl}${this.apiUrl}/OnBoardStudent`;
    //const url = `https://localhost:7275/api/student/OnBoardStudent`;
    console.log(`[Custom] POST: ${url}`);
    return this.http.post<StudentOnboarding>(url, requestDto);
  }
  UpdateStudentDetails(requestDto: StudentOnboarding): Observable<StudentOnboarding> {
    const url = `${environment.apiUrl}${this.apiUrl}/UpdateStudentDetails`;
    //const url = `https://localhost:7275/api/student/OnBoardStudent`;
    console.log(`[Custom] Put: ${url}`);
    return this.http.put<StudentOnboarding>(url, requestDto);
  }
  GetStudents(): Observable<StudentOptimized[]> {
    const url = `${environment.apiUrl}${this.apiUrl}/GetAll`;
    console.log(`[CRUD] GET: ${url}`);
    return this.http.get<StudentOptimized[]>(url);
  }
  GetStudentById(id: number): Observable<StudentDetails> {
    const url = `${environment.apiUrl}${this.apiUrl}/GetStudent/${id}`;
    console.log(`[CRUD] GET: ${url}`);
    return this.http.get<StudentDetails>(url);
  }
}