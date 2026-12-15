import { NgClass } from '@angular/common';
import { Component, input, model } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';

export type PrimeInputTextType =
  | 'email'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'text'
  | 'url';

@Component({
  selector: 'app-prime-inputtext',
  imports: [InputTextModule, NgClass],
  templateUrl: './prime-inputtext.html',
  styleUrl: './prime-inputtext.css',
})
export class PrimeInputTextComponent {
  readonly value = model('');
  readonly type = input<PrimeInputTextType>('text');
  readonly placeholder = input<string | undefined>(undefined);
  readonly autocomplete = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly ariaDescribedBy = input<string | undefined>(undefined);
  readonly title = input<string | undefined>(undefined);
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);
  readonly pattern = input<string | undefined>(undefined);
  readonly minLength = input<number | undefined>(undefined);
  readonly maxLength = input<number | undefined>(undefined);
  readonly tabIndex = input<number | undefined>(undefined);
  readonly disabled = input(false);
  readonly readOnly = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly fluid = input(false);
  readonly inputClass = input<string | undefined>(undefined);

  updateValue(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.value.set(event.target.value);
    }
  }
}
