import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Solicitud, TipoSolicitud, EstadoSolicitud } from '../shared/solicitud.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SolicitudService {
  private readonly apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  listarTipos(): Observable<TipoSolicitud[]> {
    return this.http.get<TipoSolicitud[]>(`${this.apiUrl}/tipos-solicitud`);
  }

  listarSolicitudes(estado?: EstadoSolicitud): Observable<Solicitud[]> {
    const params = estado ? { params: { estado } } : {};
    return this.http.get<Solicitud[]>(`${this.apiUrl}/solicitudes`, params);
  }

  crearSolicitud(tipoId: number, motivo: string, archivo?: File): Observable<Solicitud> {
    const formData = new FormData();
    formData.append('tipo_id', tipoId.toString());
    formData.append('motivo', motivo);
    if (archivo) formData.append('archivo', archivo);
    return this.http.post<Solicitud>(`${this.apiUrl}/solicitudes`, formData);
  }

  cambiarEstado(id: string, estado: EstadoSolicitud, respuesta?: string): Observable<Solicitud> {
    return this.http.put<Solicitud>(`${this.apiUrl}/solicitudes/${id}/estado`, { estado, respuesta });
  }

  descargarPdf(id: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/solicitudes/${id}/pdf`, { responseType: 'blob' });
  }
}
