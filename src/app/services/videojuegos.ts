import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Videojuego } from '../models/videojuego';
import { Observable, of, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class VideojuegosService {

  private readonly apiUrl = `${environment.apiUrl}/Videojuegos`;

  constructor(private http: HttpClient) {}

  // GET: api/Videojuegos
  getAll(): Observable<Videojuego[]> {
    return this.http.get<Videojuego[]>(this.apiUrl).pipe(
      retry(1),
      catchError(err => {
        // Network-level failures (status === 0) commonly appear during page reloads
        // or when TLS/connection issues occur. Return empty list in that case to
        // avoid spurious errors in the UI during reload.
        if (err && err.status === 0) {
          return of([] as Videojuego[]);
        }
        return throwError(() => err);
      })
    );
  }

  // GET: api/Videojuegos/5
  getById(id: number): Observable<Videojuego> {
    return this.http.get<Videojuego>(`${this.apiUrl}/${id}`);
  }

  // POST: api/Videojuegos
  create(videojuego: Videojuego): Observable<Videojuego> {
    return this.http.post<Videojuego>(this.apiUrl, videojuego);
  }

  // PUT: api/Videojuegos/5
  update(id: number, videojuego: Videojuego): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, videojuego);
  }

  // DELETE: api/Videojuegos/5
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
