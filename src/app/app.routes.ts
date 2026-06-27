import { Routes } from '@angular/router';
import { authGuard, funcionarioGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'nueva-solicitud',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/solicitud-form/solicitud-form.component').then((m) => m.SolicitudFormComponent),
  },
  {
    path: 'mis-solicitudes',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/mis-solicitudes/mis-solicitudes.component').then((m) => m.MisSolicitudesComponent),
  },
  {
    path: 'panel-funcionario',
    canActivate: [authGuard, funcionarioGuard],
    loadComponent: () =>
      import('./features/panel-funcionario/panel-funcionario.component').then((m) => m.PanelFuncionarioComponent),
  },
  { path: '**', redirectTo: 'login' },
];
