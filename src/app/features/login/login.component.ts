import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>VENTANILLA</h1>
        <p class="subtitle">Sistema de Gestión de Solicitudes Estudiantiles</p>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <label>Correo institucional</label>
          <input type="email" formControlName="email" placeholder="usuario@uni.edu" />

          <label>Contraseña</label>
          <input type="password" formControlName="password" placeholder="••••••••" />

          <p class="error" *ngIf="error">{{ error }}</p>

          <button type="submit" [disabled]="form.invalid || cargando">
            {{ cargando ? 'Ingresando...' : 'Ingresar' }}
          </button>
        </form>

        <p class="hint">Demo: estudiante&#64;uni.edu / estudiante123 &nbsp;|&nbsp; funcionario&#64;uni.edu / funcionario123</p>
      </div>
    </div>
  `,
  styles: [`
    .login-container { display: flex; align-items: center; justify-content: center; height: 100vh; background: #f5f7fa; }
    .login-card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); width: 360px; }
    h1 { margin: 0; color: #0d47a1; letter-spacing: 1px; }
    .subtitle { color: #666; font-size: 13px; margin-bottom: 24px; }
    label { display: block; font-size: 13px; font-weight: 600; margin: 12px 0 4px; color: #333; }
    input { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
    button { width: 100%; margin-top: 20px; padding: 11px; background: #0d47a1; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    .error { color: #c62828; font-size: 13px; }
    .hint { font-size: 11px; color: #999; margin-top: 18px; text-align: center; }
  `]
})
export class LoginComponent {
  form: ReturnType<FormBuilder['group']>;

  cargando = false;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.cargando = true;
    this.error = '';

    const { email, password } = this.form.value;
    this.auth.login(email!, password!).subscribe({
      next: (res) => {
        this.cargando = false;
        this.router.navigate([res.usuario.rol === 'funcionario' ? '/panel-funcionario' : '/mis-solicitudes']);
      },
      error: () => {
        this.cargando = false;
        this.error = 'Credenciales inválidas. Verifica tu correo y contraseña.';
      },
    });
  }
}