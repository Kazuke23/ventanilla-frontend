import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav *ngIf="auth.isAuthenticated()">
      <span class="logo">VENTANILLA</span>
      <a routerLink="/mis-solicitudes" *ngIf="!auth.esFuncionario()">Mis solicitudes</a>
      <a routerLink="/nueva-solicitud" *ngIf="!auth.esFuncionario()">Nueva solicitud</a>
      <a routerLink="/panel-funcionario" *ngIf="auth.esFuncionario()">Panel de gestión</a>
      <span class="spacer"></span>
      <span class="usuario">{{ auth.usuario()?.nombre }}</span>
      <button (click)="auth.logout()">Salir</button>
    </nav>

    <main class="contenedor">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    nav { display: flex; align-items: center; gap: 18px; background: #0d47a1; padding: 12px 24px; color: white; }
    .logo { font-weight: 700; letter-spacing: 1px; }
    nav a { color: white; text-decoration: none; font-size: 14px; opacity: 0.9; }
    nav a:hover { opacity: 1; text-decoration: underline; }
    .spacer { flex: 1; }
    .usuario { font-size: 13px; opacity: 0.85; }
    button { background: rgba(255,255,255,0.15); color: white; border: none; padding: 7px 14px; border-radius: 6px; cursor: pointer; }
    .contenedor { max-width: 960px; margin: 0 auto; padding: 0 20px 40px; }
  `]
})
export class AppComponent {
  constructor(public auth: AuthService) {}
}
