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
    path: 'layoutpage',
    loadComponent: () =>
      import('./layoutpage/layoutpage').then(
        (module) => module.LayoutPageComponent,
      ),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/dashboard').then(
            (module) => module.DashboardComponent,
          ),
        data: { title: 'Dashboard' },
      },
      {
        path: 'applications',
        loadComponent: () =>
          import('./dashboard/dashboard').then(
            (module) => module.DashboardComponent,
          ),
        data: { title: 'Applications' },
      },
      {
        path: 'layouts',
        loadComponent: () =>
          import('./dashboard/dashboard').then(
            (module) => module.DashboardComponent,
          ),
        data: { title: 'Layouts' },
      },
      {
        path: 'inventory/products',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Products' },
      },
      {
        path: 'inventory/categories',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Categories' },
      },
      {
        path: 'inventory/brands',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Brands' },
      },
      {
        path: 'inventory/units',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Units' },
      },
      {
        path: 'inventory/inventory',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Inventory' },
      },
      {
        path: 'inventory/suppliers',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Suppliers' },
      },
      {
        path: 'inventory/stock',
        loadComponent: () =>
          import('./inventory/inventory').then(
            (module) => module.InventoryComponent,
          ),
        data: { title: 'Stock' },
      },
      {
        path: 'sales/customers',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Customers' },
      },
      {
        path: 'sales/sales-orders',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Sales Orders' },
      },
      {
        path: 'sales/recurring-invoices',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Recurring Invoices' },
      },
      {
        path: 'sales/invoice-templates',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Invoice Templates' },
      },
      {
        path: 'sales/credit-notes',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Credit Notes' },
      },
      {
        path: 'sales/sales-quotes',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Sales Quotes' },
      },
      {
        path: 'sales/cash-sales',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Cash Sales' },
      },
      {
        path: 'sales/refunds',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Refunds' },
      },
      {
        path: 'sales/delivery-notes',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Delivery Notes' },
      },
      {
        path: 'sales/sales-analytics',
        loadComponent: () =>
          import('./sales/sales').then(
            (module) => module.SalesComponent,
          ),
        data: { title: 'Sales Analytics' },
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
