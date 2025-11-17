import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { EducationInfo } from '../models/education-info';

@Injectable({
  providedIn: 'root'
})
export class EducationService extends BaseService<EducationInfo> {
  protected apiUrl = '/api/education'; 
}