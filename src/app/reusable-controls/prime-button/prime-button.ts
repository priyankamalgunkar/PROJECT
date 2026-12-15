import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Apple } from '@primeicons/angular/apple';
import { Eye } from '@primeicons/angular/eye';
import { EyeSlash } from '@primeicons/angular/eye-slash';
import { Google } from '@primeicons/angular/google';
import { ButtonModule } from 'primeng/button';

export type PrimeButtonSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warn'
  | 'help'
  | 'danger'
  | 'contrast';

export type PrimeButtonSize = 'small' | 'large';
export type PrimeButtonType = 'button' | 'submit' | 'reset';
export type PrimeButtonIconPosition = 'left' | 'right';

@Component({
  selector: 'app-prime-button',
  imports: [ButtonModule, NgClass, Apple, Eye, EyeSlash, Google],
  templateUrl: './prime-button.html',
  styleUrl: './prime-button.css',
})
export class PrimeButtonComponent {
  readonly label = input('Button');
  readonly severity = input<PrimeButtonSeverity>('primary');
  readonly size = input<PrimeButtonSize | undefined>(undefined);
  readonly type = input<PrimeButtonType>('button');
  readonly icon = input<string | undefined>(undefined);
  readonly iconPosition = input<PrimeButtonIconPosition>('left');
  readonly badge = input<string | undefined>(undefined);
  readonly badgeClass = input<string | undefined>(undefined);
  readonly loadingIcon = input<string | undefined>(undefined);
  readonly buttonClass = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly title = input<string | undefined>(undefined);
  readonly id = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);
  readonly value = input<string | undefined>(undefined);
  readonly tabIndex = input<number | undefined>(undefined);
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly outlined = input(false);
  readonly text = input(false);
  readonly raised = input(false);
  readonly rounded = input(false);
  readonly plain = input(false);
  readonly link = input(false);
  readonly fluid = input(false);
  readonly iconOnly = input(false);

  readonly clicked = output<MouseEvent>();
}
