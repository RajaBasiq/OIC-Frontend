import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';  
import { BaseEntity } from '../models/base-entity';
import { environment } from '../environment';

/**
 * A generic base service for standard CRUD operations.
 * @template T The entity type (e.g., Student, Guardian, Hostel).
 */
@Injectable({
  providedIn: 'root'
})
export abstract class BaseService<T extends BaseEntity> {
  // Inject the HttpClient using the modern 'inject' function
  protected http = inject(HttpClient);
  
  // Abstract property: MUST be defined in the concrete (child) service
  protected abstract apiUrl: string;

  /**
   * Constructs the full URL for the API endpoint.
   * @param path Optional path segment to append to the base URL (e.g., '/search').
   * @returns The full API endpoint URL string.
   */
  private getUrl(path: string = ''): string {
    return `${this.apiUrl}${path}`;
  }

  // --- CRUD Operations ---

  /**
   * Retrieves all entities.
   * @returns An Observable array of entities.
   */
  getAll(): Observable<T[]> {
    const url = `${environment.apiUrl}${this.getUrl('/getall')}`;
    console.log(`[CRUD] GET: ${url}`);
    return this.http.get<T[]>(url);
  }

  /**
   * Retrieves a single entity by its ID.
   * @param id The ID of the entity.
   * @returns An Observable of the entity.
   */
  getById(id: number): Observable<T> {
    const url = `${environment.apiUrl}${this.getUrl()}/${id}`;
    console.log(`[CRUD] GET: ${url}`);
    return this.http.get<T>(url);
  }

  /**
   * Creates a new entity.
   * @param entity The entity data to create (ID is optional/ignored).
   * @returns An Observable of the newly created entity (with ID).
   */
  create(entity: Omit<T, 'id'>): Observable<T> {
    const url = `${environment.apiUrl}${this.getUrl('/Create')}`;
    console.log(`[CRUD] POST: ${url}`, entity);
    return this.http.post<T>(url, entity);
  }

  /**
   * Updates an existing entity.
   * @param entity The entity data to update (must include ID).
   * @returns An Observable of the updated entity.
   */
  update(entity: T): Observable<T> {
    const url = `${environment.apiUrl}${this.getUrl('/Update')}`;
    console.log(`[CRUD] PUT: ${url}`, entity);
    return this.http.put<T>(url, entity);
  }

  /**
   * Deletes an entity by its ID.
   * @param id The ID of the entity to delete.
   * @returns An Observable indicating successful deletion.
   */
  delete(id: number): Observable<void> {
    const url = `${environment.apiUrl}${this.getUrl()}/${id}`;
    console.log(`[CRUD] DELETE: ${url}`);
    return this.http.delete<void>(url);
  }

  // // --- Example of a Custom Query Method ---
  
  // /**
  //  * Custom method to find entities by a query parameter.
  //  * This shows how to implement non-CRUD operations specific to the base class.
  //  * @param queryParam The parameter string for the search.
  //  * @returns An Observable array of entities matching the query.
  //  */
  // search(queryParam: string): Observable<T[]> {
  //   const params = new HttpParams().set('query', queryParam);
  //   console.log(`[CRUD] GET Search: ${this.getUrl('/search')}`, params);
  //   // In a real app: return this.http.get<T[]>(this.getUrl('/search'), { params });
  //   return new Observable(observer => {
  //       // Mock data response
  //       observer.next([]); 
  //       observer.complete();
  //   });
  // }
}
