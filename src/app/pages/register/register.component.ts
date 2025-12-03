import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms'; // Agregamos FormControl
import { AuthService, RegisterData } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], 
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  
  codeControl = new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]);
  step: number = 1;
  registeredEmail: string = '';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['client', Validators.required] 
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched(); 
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const userData: RegisterData = this.registerForm.value;

    this.authService.register(userData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.registeredEmail = userData.email;
        this.step = 2; 
        this.successMessage = `Registro iniciado. Hemos enviado un código a ${this.registeredEmail}`;
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.error || error.message || 'Ocurrió un error en el registro';
      }
    });
  }

  onVerifyCode() {
    if (this.codeControl.invalid) {
      this.codeControl.markAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const code = this.codeControl.value || '';

    this.authService.verifyCode(this.registeredEmail, code).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = '¡Cuenta verificada con éxito! Redirigiendo al login...';
        
        setTimeout(() => {
          this.router.navigate(['/login']); 
        }, 2000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.error || 'El código es incorrecto o ha expirado.';
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && control.touched);
  }
}