import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { HostelInfo } from '../models/hostel-info';

@Injectable({
  providedIn: 'root'
})
export class HostelService extends BaseService<HostelInfo> {
  protected apiUrl = '/api/hostel'; 
}