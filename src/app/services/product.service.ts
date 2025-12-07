import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor() {
    this.loadInitialProducts();
  }

  private loadInitialProducts(): void {
    const mockProducts: Product[] = [
      { id: 1, name: 'Coke', price: 1.5, quantity: 10 },
      { id: 2, name: 'Pepsi', price: 1.5, quantity: 8 },
      { id: 3, name: 'Water', price: 1.0, quantity: 15 },
      { id: 4, name: 'Chips', price: 2.0, quantity: 12 },
      { id: 5, name: 'Candy Bar', price: 1.75, quantity: 9 },
      { id: 6, name: 'Cookies', price: 2.25, quantity: 7 },
    ];

    this.productsSubject.next(mockProducts);
  }

  getProducts(): Product[] {
    return this.productsSubject.value;
  }

  addProduct(product: Omit<Product, 'id'>): void {
    const products = this.getProducts();
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    const newProduct = { ...product, id: newId };
    this.productsSubject.next([...products, newProduct]);
  }

  updateProduct(updatedProduct: Product): void {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === updatedProduct.id);
    if (index !== -1) {
      products[index] = updatedProduct;
      this.productsSubject.next([...products]);
    }
  }

  deleteProduct(id: number): void {
    const products = this.getProducts().filter((p) => p.id !== id);
    this.productsSubject.next(products);
  }

  decreaseQuantity(id: number): void {
    const products = this.getProducts();
    const product = products.find((p) => p.id === id);
    if (product && product.quantity > 0) {
      product.quantity--;
      this.productsSubject.next([...products]);
    }
  }
}
