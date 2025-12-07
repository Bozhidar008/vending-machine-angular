import { Component } from '@angular/core';
import { VendingMachineComponent } from './components/vending-machine/vending-machine';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VendingMachineComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'vending-machine-angular';
}
