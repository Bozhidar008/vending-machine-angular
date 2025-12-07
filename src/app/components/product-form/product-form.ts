import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css'],
})
export class ProductFormComponent implements OnInit {
  @Input() product?: Product;
  @Input() title: string = 'Product Form';
  @Output() save = new EventEmitter<Product>();
  @Output() close = new EventEmitter<void>();

  formData = {
    id: 0,
    name: '',
    price: 0,
    quantity: 0,
  };

  ngOnInit(): void {
    if (this.product) {
      this.formData = { ...this.product };
    }
  }

  onSave(): void {
    if (
      !this.formData.name ||
      this.formData.price <= 0 ||
      this.formData.quantity < 0 ||
      this.formData.quantity > 15
    ) {
      alert('Please fill all fields correctly. Quantity must be 0-15.');
      return;
    }
    this.save.emit(this.formData);
  }

  onClose(): void {
    this.close.emit();
  }
}
