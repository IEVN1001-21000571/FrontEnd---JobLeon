import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="login-screen">
      <div class="shape shape-top"></div>
      <div class="shape shape-bottom"></div>

      <div class="login-container">
        <div class="brand-header">
          <h2 class="title">Recuperar <span class="highlight">Cuenta</span></h2>
          <p style="color: #666; font-size: 0.9rem; margin-top: 10px;">
            Ingresa tu correo y te enviaremos instrucciones.
          </p>
        </div>

        <div *ngIf="successMessage" class="alert alert-success">
          {{ successMessage }}
        </div>

        <div *ngIf="errorMessage" class="error-alert">
          {{ errorMessage }}
        </div>

        <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()" class="login-form" *ngIf="!successMessage">
          <div class="input-group">
            <input 
              type="email" 
              formControlName="email" 
              placeholder="Correo Electrónico Registrado"
              class="form-control"
              [class.input-error]="hasError('email')">
          </div>

          <div class="actions">
            <button type="submit" [disabled]="isLoading" class="btn btn-primary">
              <span *ngIf="isLoading">Enviando...</span>
              <span *ngIf="!isLoading">ENVIAR ENLACE</span>
            </button>
          </div>
        </form>

        <div class="footer-text">
          <a routerLink="/login" class="register-link">Volver al Login</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-screen { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f0f2f5; position: relative; overflow: hidden; }
    .shape { position: absolute; background: linear-gradient(45deg, #1B3A5B, #2C5F8D); border-radius: 50%; opacity: 0.1; }
    .shape-top { width: 300px; height: 300px; top: -50px; right: -50px; }
    .shape-bottom { width: 400px; height: 400px; bottom: -100px; left: -100px; }
    
    .login-container { background: white; padding: 2.5rem; border-radius: 1rem; box-shadow: 0 10px 25px rgba(0,0,0,0.05); width: 100%; max-width: 400px; z-index: 10; }
    
    .brand-header { text-align: center; margin-bottom: 2rem; }
    .title { font-size: 1.8rem; color: #1B3A5B; font-weight: 700; margin: 0; }
    .highlight { color: #3A86FF; }
    
    .login-form { display: flex; flex-direction: column; gap: 1.2rem; }
    .input-group input { width: 100%; padding: 0.8rem 1rem; border: 1px solid #e1e4e8; border-radius: 0.5rem; transition: all 0.2s; outline: none; }
    .input-group input:focus { border-color: #3A86FF; box-shadow: 0 0 0 3px rgba(58, 134, 255, 0.1); }
    .input-error { border-color: #ef476f !important; }
    
    .btn-primary { width: 100%; padding: 0.8rem; background: #1B3A5B; color: white; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .btn-primary:hover { background: #2C5F8D; }
    .btn-primary:disabled { background: #ccc; cursor: not-allowed; }
    
    .alert-success { background-color: #d4edda; color: #155724; padding: 10px; border-radius: 5px; text-align: center; margin-bottom: 15px; }
    .error-alert { background-color: #f8d7da; color: #721c24; padding: 10px; border-radius: 5px; text-align: center; margin-bottom: 15px; }
    
    .footer-text { text-align: center; margin-top: 1.5rem; font-size: 0.9rem; color: #666; }
    .register-link { color: #3A86FF; text-decoration: none; font-weight: 600; }
    .register-link:hover { text-decoration: underline; }
  `]
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  constructor() {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.forgotForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.requestPasswordReset(this.forgotForm.value.email).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Si el correo existe, recibirás un enlace para resetear tu contraseña.';
        this.forgotForm.reset();
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Hubo un error al procesar la solicitud. Intenta nuevamente.';
        console.error(error);
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.forgotForm.get(field);
    return !!(control && control.invalid && control.touched);
  }
}