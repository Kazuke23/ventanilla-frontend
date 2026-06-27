import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadoSolicitud } from '../solicitud.model';

@Component({
  selector: 'app-estado-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [ngClass]="estado">{{ etiquetas[estado] }}</span>`,
  styles: [`
    .badge {
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    .pendiente { background: #fff3cd; color: #856404; }
    .en_revision { background: #cfe2ff; color: #084298; }
    .aprobada { background: #d1e7dd; color: #0f5132; }
    .rechazada { background: #f8d7da; color: #842029; }
  `]
})
export class EstadoBadgeComponent {
  @Input() estado!: EstadoSolicitud;

  etiquetas: Record<EstadoSolicitud, string> = {
    pendiente: 'Pendiente',
    en_revision: 'En revisión',
    aprobada: 'Aprobada',
    rechazada: 'Rechazada',
  };
}
