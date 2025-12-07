import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card';
import { ControlPanelComponent } from '../control-panel/control-panel';
import { ProductFormComponent } from '../product-form/product-form';

@Component({
  selector: 'app-vending-machine',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, ControlPanelComponent, ProductFormComponent],
  templateUrl: './vending-machine.html',
  styleUrls: ['./vending-machine.css'],
})
export class VendingMachineComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  insertedAmount = 0;
  selectedProduct: Product | null = null;
  message = '';
  editingProduct: Product | null = null;
  showAddForm = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.products$.subscribe((products) => {
      this.products = products;
      this.loading = false;
    });
  }

  insertCoin(amount: number): void {
    this.insertedAmount = Math.round((this.insertedAmount + amount) * 100) / 100;
    this.message = '';
  }

  reset(): void {
    if (this.insertedAmount > 0) {
      this.message = `Returned $${this.insertedAmount.toFixed(2)}`;
    }
    this.insertedAmount = 0;
    this.selectedProduct = null;
    setTimeout(() => (this.message = ''), 3000);
  }

  buyProduct(product: Product): void {
    if (product.quantity === 0) {
      this.message = 'Out of stock!';
      setTimeout(() => (this.message = ''), 3000);
      return;
    }

    if (this.insertedAmount < product.price) {
      this.selectedProduct = product;
      this.message = `Insert $${(product.price - this.insertedAmount).toFixed(2)} more`;
      return;
    }

    const change = Math.round((this.insertedAmount - product.price) * 100) / 100;

    this.productService.decreaseQuantity(product.id);

    this.message = `Dispensing ${product.name}! Change: $${change.toFixed(2)}`;
    this.insertedAmount = 0;
    this.selectedProduct = null;
    setTimeout(() => (this.message = ''), 4000);
  }

  openAddForm(): void {
    this.showAddForm = true;
  }

  closeAddForm(): void {
    this.showAddForm = false;
  }

  openEditForm(product: Product): void {
    this.editingProduct = product;
  }

  closeEditForm(): void {
    this.editingProduct = null;
  }

  onProductAdded(product: Omit<Product, 'id'>): void {
    this.productService.addProduct(product);
    this.closeAddForm();
  }

  onProductUpdated(product: Product): void {
    this.productService.updateProduct(product);
    this.closeEditForm();
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
  }
}
