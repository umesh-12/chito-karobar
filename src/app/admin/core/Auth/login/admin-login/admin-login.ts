import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../shared-services/authService/auth.service';
import { AdminloginService } from './admin-login-service';
import { EncryptionService } from '../../../../../shared-services/encryptionservice/encryption.service';
import { ToastrService } from '@openng/ngx-toastr';

declare var $: any;
import 'select2';
@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css', './admin-login-forgot.css']
})
export class AdminLogin {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private encrypt = inject(EncryptionService);
  private el = inject(ElementRef);
  private authService = inject(AuthService);
  public service = inject(AdminloginService);


  loginForm: FormGroup;

  // UI Signals for state management
  showPassword = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  // Forgot password popup
  private forgotDialog = viewChild.required<ElementRef<HTMLDialogElement>>('forgotDialog');
  private forgotTimer?: ReturnType<typeof setTimeout>;
  forgotEmail = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });
  forgotSending = signal<boolean>(false);
  forgotSent = signal<boolean>(false);

  // Create account popup
  private registerDialog = viewChild.required<ElementRef<HTMLDialogElement>>('registerDialog');
  private registerTimer?: ReturnType<typeof setTimeout>;
  registerForm = new FormGroup({
    fullName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
    confirmPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
  registering = signal<boolean>(false);
  registerDone = signal<boolean>(false);

  // Feature list for the left panel illustration/overlay
  features = [
    {
      icon: 'M13 10V3L4 14h7v7l9-11h-7z', // Lightning / Fast billing
      title: 'Fast Billing (छिटो बिलिङ)',
      desc: 'Generate invoices in seconds with multi-terminal support'
    },
    {
      icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', // Live Stock
      title: 'Live Stock (स्टक ट्र्याकिङ)',
      desc: 'Real-time inventory alerts, low stock warnings, and automated POs'
    },
    {
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2', // Reports
      title: 'Smart Reports (विस्तृत रिपोर्ट)',
      desc: 'Interactive sales, tax, profit & loss analytics at your fingertips'
    }
  ];

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  // Helper getters for validation display
  isFieldInvalid(fieldName: string): boolean {
    const control = this.loginForm.get(fieldName);
    return !!(control && control.invalid && (control.touched || this.isSubmitting()));
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(val => !val);
  }

  openForgot(): void {
    clearTimeout(this.forgotTimer);
    this.forgotSending.set(false);
    this.forgotSent.set(false);
    this.forgotEmail.reset(this.loginForm.value.email ?? '');
    this.forgotDialog().nativeElement.showModal();
  }

  closeForgot(): void {
    this.forgotDialog().nativeElement.close();
  }

  sendResetLink(event: Event): void {
    event.preventDefault();
    if (this.forgotEmail.invalid) {
      this.forgotEmail.markAsTouched();
      return;
    }
    this.forgotSending.set(true);
    // TODO: Call the password reset API here
    this.forgotTimer = setTimeout(() => {
      this.forgotSending.set(false);
      this.forgotSent.set(true);
    }, 1200);
  }

  openRegister(): void {
    clearTimeout(this.registerTimer);
    this.registering.set(false);
    this.registerDone.set(false);
    this.registerForm.reset();
    this.registerDialog().nativeElement.showModal();
  }

  closeRegister(): void {
    this.registerDialog().nativeElement.close();
  }

  showRegisterError(name: 'fullName' | 'email' | 'password' | 'confirmPassword'): boolean {
    const control = this.registerForm.controls[name];
    return control.touched && control.invalid;
  }

  passwordMismatch(): boolean {
    const { password, confirmPassword } = this.registerForm.controls;
    return confirmPassword.touched && password.value !== confirmPassword.value;
  }

  onRegister(): void {
    const { password, confirmPassword } = this.registerForm.getRawValue();
    if (this.registerForm.invalid || password !== confirmPassword) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.registering.set(true);
    // TODO: Call the registration API here
    this.registerTimer = setTimeout(() => {
      this.registering.set(false);
      this.registerDone.set(true);
    }, 1200);
  }

  onSubmit(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage.set('Please fill in all required details correctly.');
      return;
    }

    this.isSubmitting.set(true);
    const credentials = this.loginForm.value;
    this.router.navigate(['/dashboard']).then(ok => {
      console.log('navigated:', ok, 'url:', this.router.url);
      this.isSubmitting.set(false);
    });
    // TODO: Connect to backend authentication service
    // Example integration:
    // this.authService.login(credentials.email, credentials.password, credentials.rememberMe)
    //   .pipe(finalize(() => this.isSubmitting.set(false)))
    //   .subscribe({
    //     next: (res) => {
    //       this.successMessage.set('Login successful! Opening dashboard...');
    //       this.router.navigate(['/admin/dashboard']);
    //     },
    //     error: (err) => {
    //       this.errorMessage.set(err?.message || 'Login failed. Please check your email and password.');
    //     }
    //   });

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.successMessage.set('Login successful! Opening dashboard...');
      console.log('Login credentials submitted:', { ...credentials, password: '***' });
    }, 1500);
  }
}
