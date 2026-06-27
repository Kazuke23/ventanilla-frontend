import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SolicitudService } from '../../core/solicitud.service';
import { Solicitud, EstadoSolicitud } from '../../shared/solicitud.model';
import { EstadoBadgeComponent } from '../../shared/estado-badge/estado-badge.component';

@Component({
  selector: 'app-mis-solicitudes',
  standalone: true,
  imports: [CommonModule, RouterLink, EstadoBadgeComponent],
  template: `
    <div class="header">
      <h2>Mis solicitudes</h2>
      <a routerLink="/nueva-solicitud" class="btn-nueva">+ Nueva solicitud</a>
    </div>

    <div class="filtros">
      <button *ngFor="let f of filtros" [class.activo]="filtroActual === f.valor" (click)="filtrar(f.valor)">
        {{ f.etiqueta }}
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>Tipo</th>
          <th>Motivo</th>
          <th>Estado</th>
          <th>Creada</th>
          <th>Comprobante</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let s of solicitudes">
          <td>{{ s.tipo_nombre }}</td>
          <td class="truncate">{{ s.motivo }}</td>
          <td><app-estado-badge [estado]="s.estado"></app-estado-badge></td>
          <td>{{ s.created_at | date:'dd/MM/yyyy' }}</td>
          <td>
            <button *ngIf="s.estado === 'aprobada'" (click)="descargar(s)" class="btn-pdf">Descargar PDF</button>
            <span *ngIf="s.estado === 'rechazada'" class="motivo-rechazo" [title]="s.respuesta || ''">Ver motivo</span>
          </td>
        </tr>
        <tr *ngIf="!solicitudes.length">
          <td colspan="5" class="vacio">No tienes solicitudes en este estado.</td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: center; margin: 20px 0 10px; }
    h2 { color: #0d47a1; margin: 0; }
    .btn-nueva { background: #0d47a1; color: white; padding: 9px 16px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 600; }
    .filtros { display: flex; gap: 8px; margin-bottom: 14px; }
    .filtros button { padding: 6px 14px; border: 1px solid #ccc; background: white; border-radius: 16px; cursor: pointer; font-size: 13px; }
    .filtros button.activo { background: #0d47a1; color: white; border-color: #0d47a1; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f5f7fa; font-size: 12px; text-transform: uppercase; color: #666; }
    .truncate { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .btn-pdf { background: #1b5e20; color: white; border: none; padding: 6px 10px; border-radius: 5px; font-size: 12px; cursor: pointer; }
    .motivo-rechazo { color: #c62828; font-size: 12px; cursor: help; text-decoration: underline dotted; }
    .vacio { text-align: center; color: #999; padding: 24px; }
  `]
})
export class MisSolicitudesComponent implements OnInit {
  solicitudes: Solicitud[] = [];
  filtroActual: EstadoSolicitud | undefined;

  filtros: { etiqueta: string; valor: EstadoSolicitud | undefined }[] = [
    { etiqueta: 'Todas', valor: undefined },
    { etiqueta: 'Pendientes', valor: 'pendiente' },
    { etiqueta: 'En revisión', valor: 'en_revision' },
    { etiqueta: 'Aprobadas', valor: 'aprobada' },
    { etiqueta: 'Rechazadas', valor: 'rechazada' },
  ];

  constructor(private solicitudService: SolicitudService) {}

  ngOnInit(): void {
    this.cargar();
  }

  filtrar(estado: EstadoSolicitud | undefined): void {
    this.filtroActual = estado;
    this.cargar();
  }

  cargar(): void {
    this.solicitudService.listarSolicitudes(this.filtroActual).subscribe((data) => (this.solicitudes = data));
  }

  descargar(s: Solicitud): void {
    this.solicitudService.descargarPdf(s.id).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `comprobante_${s.id}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
