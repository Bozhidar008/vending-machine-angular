import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() isSelected: boolean = false;
  @Output() buy = new EventEmitter<Product>();
  @Output() edit = new EventEmitter<Product>();
  @Output() delete = new EventEmitter<number>();

  onBuy(): void {
    this.buy.emit(this.product);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.product);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.product.id);
  }
}
