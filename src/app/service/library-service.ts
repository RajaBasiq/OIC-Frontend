import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { LibraryInfo } from '../models/library-info';

@Injectable({
  providedIn: 'root'
})
export class LibraryService extends BaseService<LibraryInfo> {
  protected apiUrl = '/api/library'; 
}