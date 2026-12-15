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
import { PrimeInputTextComponent } from '../../reusable-controls/prime-inputtext/prime-inputtext';

export interface ForgotPasswordEmail {
  email: string;
}

export interface ForgotPasswordCode {
  email: string;
  code: string;
}

export interface ResetPasswordDetails {
  email: string;
  password: string;
}

type CodeControlName = 'digit0' | 'digit1' | 'digit2' | 'digit3' | 'digit4' | 'digit5';

const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-forgot-password-form',
  host: {
    class: 'block',
  },
  imports: [ReactiveFormsModule, PrimeButtonComponent, PrimeInputTextComponent],
  templateUrl: './forgot-password-form.html',
  styleUrl: './forgot-password-form.css',
})
export class ForgotPasswordFormComponent {
  private readonly router = inject(Router);

  readonly resetLinkRequested = output<ForgotPasswordEmail>();
  readonly codeVerified = output<ForgotPasswordCode>();
  readonly passwordResetSubmitted = output<ResetPasswordDetails>();
  readonly signInRequested = output<void>();

  readonly currentStep = signal<'email' | 'verify' | 'reset'>('email');
  readonly showPassword = signal(false);
  readonly showConfirmPassword = signal(false);
  readonly resetCompleted = signal(false);
  readonly codeControlNames = [
    'digit0',
    'digit1',
    'digit2',
    'digit3',
    'digit4',
    'digit5',
  ] as const;

  readonly emailForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  readonly codeForm = new FormGroup({
    digit0: this.createCodeControl(),
    digit1: this.createCodeControl(),
    digit2: this.createCodeControl(),
    digit3: this.createCodeControl(),
    digit4: this.createCodeControl(),
    digit5: this.createCodeControl(),
  });

  readonly resetPasswordForm = new FormGroup(
    {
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
    },
    { validators: passwordsMatchValidator },
  );

  onSendResetLink(): void {
    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    this.resetLinkRequested.emit(this.emailForm.getRawValue());
    this.currentStep.set('verify');
  }

  updateEmail(value: string): void {
    this.emailForm.controls.email.setValue(value);
    this.emailForm.controls.email.markAsTouched();
  }

  updateCode(controlName: CodeControlName, value: string): void {
    const digit = value.replace(/\D/g, '').slice(-1);
    const control = this.codeForm.controls[controlName];
    control.setValue(digit);
    control.markAsTouched();
  }

  onVerifyCode(): void {
    if (this.codeForm.invalid) {
      this.codeForm.markAllAsTouched();
      return;
    }

    const code = Object.values(this.codeForm.getRawValue()).join('');
    this.codeVerified.emit({
      email: this.emailForm.controls.email.value,
      code,
    });
    this.currentStep.set('reset');
  }

  onResendCode(): void {
    this.resetLinkRequested.emit(this.emailForm.getRawValue());
  }

  updatePassword(value: string): void {
    this.resetPasswordForm.controls.password.setValue(value);
    this.resetPasswordForm.controls.password.markAsTouched();
  }

  updateConfirmPassword(value: string): void {
    this.resetPasswordForm.controls.confirmPassword.setValue(value);
    this.resetPasswordForm.controls.confirmPassword.markAsTouched();
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword.update((visible) => !visible);
  }

  onResetPassword(): void {
    this.resetCompleted.set(false);

    if (this.resetPasswordForm.invalid) {
      this.resetPasswordForm.markAllAsTouched();
      return;
    }

    this.passwordResetSubmitted.emit({
      email: this.emailForm.controls.email.value,
      password: this.resetPasswordForm.controls.password.value,
    });
    this.resetCompleted.set(true);
  }

  onBackToSignIn(): void {
    this.signInRequested.emit();
    void this.router.navigate(['/login']);
  }

  private createCodeControl(): FormControl<string> {
    return new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d$/)],
    });
  }
}
