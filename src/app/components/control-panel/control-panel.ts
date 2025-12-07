import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-control-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './control-panel.html',
  styleUrls: ['./control-panel.css'],
})
export class ControlPanelComponent {
  @Input() insertedAmount: number = 0;
  @Input() message: string = '';
  @Output() insertCoin = new EventEmitter<number>();
  @Output() reset = new EventEmitter<void>();

  coins = [0.25, 0.5, 1.0, 2.0];

  onInsertCoin(amount: number): void {
    this.insertCoin.emit(amount);
  }

  onReset(): void {
    this.reset.emit();
  }
}
