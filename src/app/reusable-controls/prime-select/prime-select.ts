import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-prime-select',
  imports: [FormsModule, SelectModule],
  templateUrl: './prime-select.html',
  styleUrl: './prime-select.css',
  host: {
    '[class.prime-select--fluid]': 'fluid()',
  },
})
export class PrimeSelectComponent {
  readonly options = input<unknown[]>([]);
  readonly value = model<unknown>(null);
  readonly optionLabel = input('label');
  readonly optionValue = input('value');
  readonly placeholder = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);
  readonly disabled = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly filter = input(false);
  readonly showClear = input(false);
  readonly fluid = input(false);
}
