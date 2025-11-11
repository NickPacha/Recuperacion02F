import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medico } from '../models/medico';

@Injectable({ providedIn: 'root' })
export class MedicoService {
  private url = 'http://localhost:8080/medicos'; // Ajusta según tu backend

  constructor(private http: HttpClient) {}

  listar() {
  this.medicoService.listar().subscribe({
    next: (data: Medico[]) => (this.medicos = data),
    error: (err: any) => console.error('Error al listar médicos:', err),
  });
}


  crear(dto: Medico): Observable<Medico> {
    return this.http.post<Medico>(this.url, dto);
  }

  actualizar(id: number, dto: Medico): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, dto);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
