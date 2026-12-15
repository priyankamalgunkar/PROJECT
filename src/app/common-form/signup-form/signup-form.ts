import { Component, inject, output, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { PrimeButtonComponent } from '../../reusable-controls/prime-button/prime-button';
import { PrimeCheckboxComponent } from '../../reusable-controls/prime-checkbox/prime-checkbox';
import { PrimeInputTextComponent } from '../../reusable-controls/prime-inputtext/prime-inputtext';

export interface SignupDetails {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-signup-form',
  host: {
    class: 'block',
  },
  imports: [
    ReactiveFormsModule,
    PrimeButtonComponent,
    PrimeCheckboxComponent,
    PrimeInputTextComponent,
  ],
  templateUrl: './signup-form.html',
  styleUrl: './signup-form.css',
})
export class SignupFormComponent {
  private readonly router = inject(Router);

  readonly signupSubmitted = output<SignupDetails>();
  readonly signInRequested = output<void>();

  readonly signupForm = new FormGroup(
    {
      firstName: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      lastName: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.pattern(/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8}$/),
        ],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      acceptedTerms: new FormControl(false, {
        nonNullable: true,
        validators: [Validators.requiredTrue],
      }),
    },
    { validators: passwordsMatchValidator },
  );

  readonly showPassword = signal(false);
  readonly showConfirmPassword = signal(false);
  submitted = false;

  onSubmit(): void {
    this.submitted = false;

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.submitted = true;
    this.signupSubmitted.emit(this.signupForm.getRawValue());
  }

  updateField(
    controlName:
      | 'firstName'
      | 'lastName'
      | 'email'
      | 'password'
      | 'confirmPassword',
    value: string,
  ): void {
    const control = this.signupForm.controls[controlName];
    control.setValue(value);
    control.markAsTouched();
  }

  updateTerms(accepted: boolean): void {
    this.signupForm.controls.acceptedTerms.setValue(accepted);
    this.signupForm.controls.acceptedTerms.markAsTouched();
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword.update((visible) => !visible);
  }

  onSignIn(): void {
    this.signInRequested.emit();
    void this.router.navigate(['/login']);
  }
}
