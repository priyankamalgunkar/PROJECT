import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./common-form/login-form/login-form').then(
        (module) => module.LoginFormComponent,
      ),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./common-form/signup-form/signup-form').then(
        (module) => module.SignupFormComponent,
      ),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./common-form/forgot-password-form/forgot-password-form').then(
        (module) => module.ForgotPasswordFormComponent,
      ),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
