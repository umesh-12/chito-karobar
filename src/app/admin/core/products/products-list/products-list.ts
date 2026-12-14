import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
}

const LOW_STOCK = 10;

@Component({
  selector: 'app-products-list',
  imports: [DecimalPipe, ReactiveFormsModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  private formDialog = viewChild.required<ElementRef<HTMLDialogElement>>('formDialog');
  private deleteDialog = viewChild.required<ElementRef<HTMLDialogElement>>('deleteDialog');

  readonly pageSize = 8;

  // TODO: replace this sample data with your product API
  products = signal<Product[]>([
    { id: 1, name: 'Dog Food 5kg', sku: 'PRD-001', category: 'Food', price: 2450, stock: 2 },
    { id: 2, name: 'Cat Litter 10L', sku: 'PRD-002', category: 'Hygiene', price: 1200, stock: 3 },
    { id: 3, name: 'Pet Shampoo', sku: 'PRD-003', category: 'Hygiene', price: 480, stock: 6 },
    { id: 4, name: 'Leash (Medium)', sku: 'PRD-004', category: 'Accessories', price: 650, stock: 8 },
    { id: 5, name: 'Cat Food 1kg', sku: 'PRD-005', category: 'Food', price: 890, stock: 45 },
    { id: 6, name: 'Feeding Bowl', sku: 'PRD-006', category: 'Accessories', price: 320, stock: 60 },
    { id: 7, name: 'Vitamin Syrup', sku: 'PRD-007', category: 'Medicine', price: 540, stock: 0 },
    { id: 8, name: 'Deworming Tablet', sku: 'PRD-008', category: 'Medicine', price: 150, stock: 120 },
    { id: 9, name: 'Chew Toy', sku: 'PRD-009', category: 'Accessories', price: 275, stock: 34 },
    { id: 10, name: 'Puppy Milk 400g', sku: 'PRD-010', category: 'Food', price: 1350, stock: 18 },
    { id: 11, name: 'puppy food', sku: 'PRD-011', category: 'Toys', price: 1350, stock: 18 },
  ]);

  search = signal('');
  category = signal('');
  page = signal(1);
  editingId = signal<number | null>(null);
  deleting = signal<Product | null>(null);

  categories = computed(() => [...new Set(this.products().map((p) => p.category))].sort());

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.category();
    return this.products().filter(
      (p) =>
        (!category || p.category === category) &&
        (p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)),
    );
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  currentPage = computed(() => Math.min(this.page(), this.totalPages()));
  pageItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    sku: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    category: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    price: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    stock: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
  });

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
    this.page.set(1);
    const result = this.filtered();          // naya search anusar ko list
    console.log('Bhetiyo:', result.length);
  }

  onCategory(event: Event): void {
    this.category.set((event.target as HTMLSelectElement).value);
    this.page.set(1);
  }

  status(product: Product): { label: string; tone: string } {
    if (product.stock === 0) return { label: 'Out of stock', tone: 'red' };
    if (product.stock < LOW_STOCK) return { label: 'Low stock', tone: 'orange' };
    return { label: 'In stock', tone: 'green' };
  }

  openForm(product?: Product): void {
    this.editingId.set(product?.id ?? null);
    this.form.reset(product);
    this.formDialog().nativeElement.showModal();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const id = this.editingId();
    // TODO: call create / update API here
    this.products.update((list) =>
      id === null
        ? [{ id: Math.max(0, ...list.map((p) => p.id)) + 1, ...value }, ...list]
        : list.map((p) => (p.id === id ? { id, ...value } : p)),
    );
    this.formDialog().nativeElement.close();
  }

  askDelete(product: Product): void {
    this.deleting.set(product);
    this.deleteDialog().nativeElement.showModal();
  }

  confirmDelete(): void {
    const id = this.deleting()?.id;
    // TODO: call delete API here
    this.products.update((list) => list.filter((p) => p.id !== id));
    this.deleteDialog().nativeElement.close();
  }

  showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }
}
