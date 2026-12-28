import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

interface MenuItem {
  label: string;
  route: string;
  icon: 'dashboard' | 'grid' | 'layout' | 'box' | 'users' | 'document' | 'chart';
}

interface MenuSection {
  title: string;
  expanded: boolean;
  items: MenuItem[];
}

@Component({
  selector: 'app-layoutpage',
  imports: [NgClass, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layoutpage.html',
  styleUrl: './layoutpage.css',
})
export class LayoutPageComponent {
  sidebarOpen = false;
  sidebarCollapsed = false;

  readonly menuSections: MenuSection[] = [
    {
      title: 'Main',
      expanded: true,
      items: [
        { label: 'Dashboard', route: '/layoutpage/dashboard', icon: 'dashboard' },
      ],
    },
    {
      title: 'Inventory',
      expanded: true,
      items: [
        { label: 'Products', route: '/layoutpage/inventory/products', icon: 'box' },
        { label: 'Categories', route: '/layoutpage/inventory/categories', icon: 'grid' },
        { label: 'Brands', route: '/layoutpage/inventory/brands', icon: 'layout' },
        { label: 'Units', route: '/layoutpage/inventory/units', icon: 'box' },
        { label: 'Inventory', route: '/layoutpage/inventory/inventory', icon: 'box' },
        { label: 'Suppliers', route: '/layoutpage/inventory/suppliers', icon: 'users' },
        { label: 'Stock', route: '/layoutpage/inventory/stock', icon: 'chart' },
      ],
    },
    {
      title: 'Sales',
      expanded: true,
      items: [
        { label: 'Customers', route: '/layoutpage/sales/customers', icon: 'users' },
        { label: 'Sales Orders', route: '/layoutpage/sales/sales-orders', icon: 'document' },
        {
          label: 'Recurring Invoices',
          route: '/layoutpage/sales/recurring-invoices',
          icon: 'document',
        },
        {
          label: 'Invoice Templates',
          route: '/layoutpage/sales/invoice-templates',
          icon: 'document',
        },
        { label: 'Credit Notes', route: '/layoutpage/sales/credit-notes', icon: 'document' },
        { label: 'Sales Quotes', route: '/layoutpage/sales/sales-quotes', icon: 'document' },
        { label: 'Cash Sales', route: '/layoutpage/sales/cash-sales', icon: 'document' },
        { label: 'Refunds', route: '/layoutpage/sales/refunds', icon: 'document' },
        {
          label: 'Delivery Notes',
          route: '/layoutpage/sales/delivery-notes',
          icon: 'document',
        },
        {
          label: 'Sales Analytics',
          route: '/layoutpage/sales/sales-analytics',
          icon: 'chart',
        },
      ],
    },
  ];

  private readonly route = inject(ActivatedRoute);

  readonly title = toSignal(
    this.route.data.pipe(map((data) => String(data['title'] ?? ''))),
    { initialValue: '' },
  );

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleSidebarCollapse(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  toggleSection(section: MenuSection): void {
    section.expanded = !section.expanded;
  }
}
