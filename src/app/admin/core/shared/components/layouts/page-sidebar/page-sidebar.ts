import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-page-sidebar',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  templateUrl: './page-sidebar.html',
  styleUrl: './page-sidebar.css',
})
export class PageSidebar {
  private router = inject(Router);

  isSidebarCollapsed = input(false);
  menuToggle = output<void>();

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  // menus the user has opened or closed by hand
  private toggled = signal<Record<number, boolean>>({});

  isActive(menu: any): boolean {
    return !!menu.children?.some((c: any) => this.url().startsWith(c.path) || this.isActive(c));
  }

  isOpen(menu: any): boolean {
    return !this.isSidebarCollapsed() && (this.toggled()[menu.menuId] ?? this.isActive(menu));
  }

  toggle(menu: any): void {
    const open = !this.isOpen(menu);
    if (this.isSidebarCollapsed()) this.menuToggle.emit();
    this.toggled.update((t) => ({ ...t, [menu.menuId]: open }));
  }

  MenuList: any[] = [
    { menuId: 1, menuName: 'Dashboard', menuIcon: 'ri-dashboard-line', path: '/dashboard', formName: 'dashboard' },
    {
      menuId: 2, menuName: 'Products', menuIcon: 'ri-shopping-bag-3-line', path: '/products', formName: 'Products',
      children: [
        { menuId: 2.1, menuName: 'Product List', menuIcon: 'ri-list-check-2', path: '/products/products-list', formName: 'products-list' },
        { menuId: 2.2, menuName: 'Category', menuIcon: 'ri-grid-line', path: '/products/category', formName: 'category' },
        { menuId: 2.3, menuName: 'Brand', menuIcon: 'ri-price-tag-3-line', path: '/products/product-brand', formName: 'product-brand' },
        { menuId: 2.4, menuName: 'Type', menuIcon: 'ri-shape-line', path: '/products/product-type', formName: 'product-type' },
        { menuId: 2.5, menuName: 'Unit', menuIcon: 'ri-scales-3-line', path: '/products/product-unit', formName: 'product-unit' },
        { menuId: 2.6, menuName: 'Batch', menuIcon: 'ri-stack-line', path: '/products/product-batch', formName: 'product-batch' },
      ],
    },
    {
      menuId: 3, menuName: 'Purchase', menuIcon: 'ri-truck-line', path: '/purchase', formName: 'purchase', // new
      children: [
        { menuId: 3.1, menuName: 'New Purchase', menuIcon: 'ri-add-box-line', path: '/purchase/new', formName: 'purchase-new' }, // new
        { menuId: 3.2, menuName: 'Purchase List', menuIcon: 'ri-file-list-2-line', path: '/purchase/list', formName: 'purchase-list' }, // new
        { menuId: 3.3, menuName: 'Purchase Return', menuIcon: 'ri-arrow-go-forward-line', path: '/purchase/return', formName: 'purchase-return' }, // new
      ],
    },
    {
      menuId: 4, menuName: 'Sales', menuIcon: 'ri-money-dollar-circle-line', path: '/sales', formName: 'sales',
      children: [
        { menuId: 4.1, menuName: 'New Sale', menuIcon: 'ri-add-box-line', path: '/sales/new', formName: 'sales-new' }, // new
        { menuId: 4.2, menuName: 'Sales Orders', menuIcon: 'ri-shopping-cart-2-line', path: '/admin-orders', formName: 'Orders' },
        { menuId: 4.3, menuName: 'Sales Return', menuIcon: 'ri-arrow-go-back-line', path: '/sales/sales-return', formName: 'sales-return' },
        { menuId: 4.4, menuName: 'Sales Return List', menuIcon: 'ri-file-list-2-line', path: '/sales/sales-return-list', formName: 'sales-return-list' },
      ],
    },
    {
      menuId: 5, menuName: 'Stock', menuIcon: 'ri-archive-line', path: '/stock', formName: 'stock',
      children: [
        { menuId: 5.1, menuName: 'Stock Details', menuIcon: 'ri-file-list-3-line', path: '/stock/stock-details', formName: 'StockDetails' },
        { menuId: 5.2, menuName: 'Stock Ledger', menuIcon: 'ri-book-open-line', path: '/stock/stock-ledger', formName: 'StockLedger' },
        { menuId: 5.3, menuName: 'Stock Out', menuIcon: 'ri-logout-box-r-line', path: '/stock/stock-out', formName: 'StockOut' },
      ],
    },
    {
      menuId: 6, menuName: 'Parties', menuIcon: 'ri-group-line', path: '/parties', formName: 'parties', // new
      children: [
        { menuId: 6.1, menuName: 'Suppliers', menuIcon: 'ri-user-shared-line', path: '/parties/suppliers', formName: 'suppliers' }, // new
        { menuId: 6.2, menuName: 'Customers', menuIcon: 'ri-user-received-line', path: '/parties/customers', formName: 'customers' }, // new
      ],
    },
    {
      menuId: 7, menuName: 'Company', menuIcon: 'ri-building-line', path: '/company-detail', formName: 'CompanyDetail',
      children: [
        { menuId: 7.1, menuName: 'Company Details', menuIcon: 'ri-building-4-line', path: '/company-detail/company', formName: 'Company' },
        { menuId: 7.2, menuName: 'Branch', menuIcon: 'ri-git-branch-line', path: '/company-detail/branch', formName: 'Branch' },
      ],
    },
    {
      menuId: 8, menuName: 'Settings', menuIcon: 'ri-settings-4-line', path: '/settings', formName: 'settings',
      children: [
        { menuId: 8.1, menuName: 'Fiscal Year', menuIcon: 'ri-calendar-event-line', path: '/settings/fiscal-year', formName: 'fiscal-year' },
        { menuId: 8.2, menuName: 'Prefix Suffix', menuIcon: 'ri-text-spacing', path: '/settings/prefix-suffix', formName: 'PrefixSuffix' },
      ],
    },
  ];
}
