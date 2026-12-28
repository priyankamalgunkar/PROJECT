import { Component, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PrimeButtonComponent } from '../../reusable-controls/prime-button/prime-button';
import { PrimeCheckboxComponent } from '../../reusable-controls/prime-checkbox/prime-checkbox';
import { PrimeInputTextComponent } from '../../reusable-controls/prime-inputtext/prime-inputtext';

export interface LoginCredentials {
  username: string;
  password: string;
}

@Component({
  selector: 'app-login-form',
  host: {
    class: 'block',
  },
  imports: [
    ReactiveFormsModule,
    PrimeButtonComponent,
    PrimeCheckboxComponent,
    PrimeInputTextComponent,
  ],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginFormComponent {
  private readonly router = inject(Router);

  readonly loginSubmitted = output<LoginCredentials>();
  readonly signupRequested = output<void>();
  readonly passwordResetRequested = output<void>();
  readonly loginForm = new FormGroup({
    username: new FormControl('', {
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
  });

  submitted = false;
  showPassword = false;
  rememberMe = false;

  onSubmit(): void {
    this.submitted = false;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.submitted = true;
    this.loginSubmitted.emit(this.loginForm.getRawValue());
    void this.router.navigate(['/layoutpage']);
  }

  updateUsername(value: string): void {
    this.loginForm.controls.username.setValue(value);
    this.loginForm.controls.username.markAsTouched();
  }

  updatePassword(value: string): void {
    this.loginForm.controls.password.setValue(value);
    this.loginForm.controls.password.markAsTouched();
  }

  onSignup(): void {
    this.signupRequested.emit();
    void this.router.navigate(['/signup']);
  }

  onPasswordReset(): void {
    this.passwordResetRequested.emit();
    void this.router.navigate(['/forgot-password']);
  }
  
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
