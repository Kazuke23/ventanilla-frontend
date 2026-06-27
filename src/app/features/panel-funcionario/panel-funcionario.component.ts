import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SolicitudService } from '../../core/solicitud.service';
import { Solicitud, EstadoSolicitud } from '../../shared/solicitud.model';
import { EstadoBadgeComponent } from '../../shared/estado-badge/estado-badge.component';

@Component({
  selector: 'app-panel-funcionario',
  standalone: true,
  imports: [CommonModule, FormsModule, EstadoBadgeComponent],
  template: `
    <h2>Panel del funcionario</h2>

    <div class="filtros">
      <button *ngFor="let f of filtros" [class.activo]="filtroActual === f.valor" (click)="filtrar(f.valor)">
        {{ f.etiqueta }}
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>Estudiante</th>
          <th>Tipo</th>
          <th>Motivo</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let s of solicitudes">
          <td>{{ s.usuario_nombre }}</td>
          <td>{{ s.tipo_nombre }}</td>
          <td class="truncate">{{ s.motivo }}</td>
          <td><app-estado-badge [estado]="s.estado"></app-estado-badge></td>
          <td class="acciones">
            <button *ngIf="s.estado === 'pendiente'" (click)="cambiarEstado(s, 'en_revision')" class="btn-revision">Tomar</button>
            <button *ngIf="s.estado !== 'aprobada' && s.estado !== 'rechazada'" (click)="aprobar(s)" class="btn-aprobar">Aprobar</button>
            <button *ngIf="s.estado !== 'aprobada' && s.estado !== 'rechazada'" (click)="abrirRechazo(s)" class="btn-rechazar">Rechazar</button>
          </td>
        </tr>
        <tr *ngIf="!solicitudes.length">
          <td colspan="5" class="vacio">No hay solicitudes en este estado.</td>
        </tr>
      </tbody>
    </table>

    <!-- Modal simple de rechazo -->
    <div class="modal-overlay" *ngIf="solicitudParaRechazar" (click)="cerrarModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>Rechazar solicitud</h3>
        <p>Indica el motivo del rechazo (obligatorio). Se notificará al estudiante por email.</p>
        <textarea [(ngModel)]="motivoRechazo" rows="4" placeholder="Motivo del rechazo..."></textarea>
        <div class="modal-acciones">
          <button (click)="cerrarModal()" class="btn-cancelar">Cancelar</button>
          <button (click)="confirmarRechazo()" [disabled]="!motivoRechazo.trim()" class="btn-rechazar">Confirmar rechazo</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h2 { color: #0d47a1; }
    .filtros { display: flex; gap: 8px; margin-bottom: 14px; }
    .filtros button { padding: 6px 14px; border: 1px solid #ccc; background: white; border-radius: 16px; cursor: pointer; font-size: 13px; }
    .filtros button.activo { background: #0d47a1; color: white; border-color: #0d47a1; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; }
    th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #eee; font-size: 14px; }
    th { background: #f5f7fa; font-size: 12px; text-transform: uppercase; color: #666; }
    .truncate { max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acciones { display: flex; gap: 6px; }
    .acciones button { border: none; padding: 6px 10px; border-radius: 5px; font-size: 12px; cursor: pointer; color: white; }
    .btn-revision { background: #0d47a1; }
    .btn-aprobar { background: #1b5e20; }
    .btn-rechazar { background: #c62828; }
    .vacio { text-align: center; color: #999; padding: 24px; }

    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; }
    .modal { background: white; padding: 24px; border-radius: 10px; width: 380px; }
    .modal textarea { width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #ccc; box-sizing: border-box; font-family: inherit; }
    .modal-acciones { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
    .btn-cancelar { background: #eee; color: #333; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }
  `]
})
export class PanelFuncionarioComponent implements OnInit {
  solicitudes: Solicitud[] = [];
  filtroActual: EstadoSolicitud | undefined = 'pendiente';
  solicitudParaRechazar: Solicitud | null = null;
  motivoRechazo = '';

  filtros: { etiqueta: string; valor: EstadoSolicitud | undefined }[] = [
    { etiqueta: 'Pendientes', valor: 'pendiente' },
    { etiqueta: 'En revisión', valor: 'en_revision' },
    { etiqueta: 'Aprobadas', valor: 'aprobada' },
    { etiqueta: 'Rechazadas', valor: 'rechazada' },
    { etiqueta: 'Todas', valor: undefined },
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

  cambiarEstado(s: Solicitud, estado: EstadoSolicitud): void {
    this.solicitudService.cambiarEstado(s.id, estado).subscribe(() => this.cargar());
  }

  aprobar(s: Solicitud): void {
    this.cambiarEstado(s, 'aprobada');
  }

  abrirRechazo(s: Solicitud): void {
    this.solicitudParaRechazar = s;
    this.motivoRechazo = '';
  }

  cerrarModal(): void {
    this.solicitudParaRechazar = null;
  }

  confirmarRechazo(): void {
    if (!this.solicitudParaRechazar || !this.motivoRechazo.trim()) return;
    this.solicitudService
      .cambiarEstado(this.solicitudParaRechazar.id, 'rechazada', this.motivoRechazo)
      .subscribe(() => {
        this.cerrarModal();
        this.cargar();
      });
  }
}
