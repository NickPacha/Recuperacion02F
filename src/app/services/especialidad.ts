import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Especialidad } from '../models/especialidad';

@Injectable({ providedIn: 'root' })
export class EspecialidadService {
  private url = 'http://localhost:8080/especialidades'; // Ajusta la URL a tu backend

  constructor(private http: HttpClient) {}

  listar(): Observable<Especialidad[]> {
    return this.http.get<Especialidad[]>(this.url);
  }

  crear(dto: Especialidad): Observable<Especialidad> {
    return this.http.post<Especialidad>(this.url, dto);
  }

  actualizar(id: number, dto: Especialidad): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, dto);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
