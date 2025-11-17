import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { GuardianInfo } from '../models/guardian-info';

@Injectable({
  providedIn: 'root'
})
export class GuardianService extends BaseService<GuardianInfo> {
  protected apiUrl = '/api/guardian'; 

}