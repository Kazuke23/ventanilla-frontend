import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SolicitudService } from '../../core/solicitud.service';
import { TipoSolicitud } from '../../shared/solicitud.model';

@Component({
  selector: 'app-solicitud-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h2>Nueva solicitud</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <label>Tipo de solicitud</label>
        <select formControlName="tipo_id">
          <option [value]="null" disabled>Selecciona un tipo</option>
          <option *ngFor="let tipo of tipos" [value]="tipo.id">
            {{ tipo.nombre }} (respuesta en {{ tipo.dias_respuesta }} días)
          </option>
        </select>

        <label>Motivo / detalle</label>
        <textarea formControlName="motivo" rows="4" placeholder="Describe brevemente para qué necesitas este documento..."></textarea>

        <label>Archivo adjunto (opcional)</label>
        <input type="file" (change)="onArchivoSeleccionado($event)" />

        <p class="exito" *ngIf="exito">Solicitud creada correctamente. Puedes verla en "Mis solicitudes".</p>
        <p class="error" *ngIf="error">{{ error }}</p>

        <button type="submit" [disabled]="form.invalid || enviando">
          {{ enviando ? 'Enviando...' : 'Enviar solicitud' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    .card { max-width: 520px; margin: 24px auto; background: white; padding: 28px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.06); }
    h2 { margin-top: 0; color: #0d47a1; }
    label { display: block; font-size: 13px; font-weight: 600; margin: 14px 0 4px; color: #333; }
    select, textarea, input[type=file] { width: 100%; padding: 9px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; font-family: inherit; }
    button { margin-top: 18px; padding: 10px 22px; background: #0d47a1; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    .exito { color: #1b5e20; font-size: 13px; }
    .error { color: #c62828; font-size: 13px; }
  `]
})
export class SolicitudFormComponent implements OnInit {
  tipos: TipoSolicitud[] = [];
  archivo?: File;
  enviando = false;
  exito = false;
  error = '';

  form: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private solicitudService: SolicitudService,
    private router: Router
  ) {
    this.form = this.fb.group({
      tipo_id: [null, Validators.required],
      motivo: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.solicitudService.listarTipos().subscribe((tipos) => (this.tipos = tipos));
  }

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.archivo = input.files?.[0];
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.enviando = true;
    this.error = '';
    this.exito = false;

    const { tipo_id, motivo } = this.form.value;
    this.solicitudService.crearSolicitud(tipo_id!, motivo!, this.archivo).subscribe({
      next: () => {
        this.enviando = false;
        this.exito = true;
        this.form.reset();
        setTimeout(() => this.router.navigate(['/mis-solicitudes']), 1200);
      },
      error: () => {
        this.enviando = false;
        this.error = 'No se pudo enviar la solicitud. Intenta nuevamente.';
      },
    });
  }
}