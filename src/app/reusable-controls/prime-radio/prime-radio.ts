import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';

export type PrimeRadioSize = 'large' | 'small';
export type PrimeRadioVariant = 'filled' | 'outlined';

@Component({
  selector: 'app-prime-radio',
  imports: [FormsModule, RadioButtonModule],
  templateUrl: './prime-radio.html',
  styleUrl: './prime-radio.css',
})
export class PrimeRadioComponent {
  readonly value = model<unknown>(null);
  readonly optionValue = input<unknown>(null);
  readonly label = input<string | undefined>(undefined);
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly ariaLabelledBy = input<string | undefined>(undefined);
  readonly tabIndex = input<number | undefined>(undefined);
  readonly disabled = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly binary = input(false);
  readonly autofocus = input(false);
  readonly variant = input<PrimeRadioVariant | undefined>(undefined);
  readonly size = input<PrimeRadioSize | undefined>(undefined);
}
