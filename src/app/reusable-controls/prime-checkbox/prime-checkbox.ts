import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

export type PrimeCheckboxVariant = 'filled' | 'outlined';
export type PrimeCheckboxSize = 'large' | 'small';

@Component({
  selector: 'app-prime-checkbox',
  imports: [FormsModule, CheckboxModule],
  templateUrl: './prime-checkbox.html',
  styleUrl: './prime-checkbox.css',
})
export class PrimeCheckboxComponent {
  readonly checked = model(false);
  readonly label = input<string | undefined>(undefined);
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly ariaLabelledBy = input<string | undefined>(undefined);
  readonly tabIndex = input<number | undefined>(undefined);
  readonly disabled = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly autofocus = input(false);
  readonly variant = input<PrimeCheckboxVariant | undefined>(undefined);
  readonly size = input<PrimeCheckboxSize | undefined>(undefined);
}
