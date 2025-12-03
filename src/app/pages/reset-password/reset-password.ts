import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-screen">
      <div class="shape shape-top"></div>
      <div class="shape shape-bottom"></div>

      <div class="login-container">
        <div class="brand-header">
          <h2 class="title">Nueva <span class="highlight">Contraseña</span></h2>
        </div>

        <div *ngIf="errorMessage" class="error-alert">
          {{ errorMessage }}
        </div>

        <form [formGroup]="resetForm" (ngSubmit)="onSubmit()" class="login-form">
          
          <div class="input-group">
            <input 
              type="password" 
              formControlName="password" 
              placeholder="Nueva contraseña"
              class="form-control"
              [class.input-error]="hasError('password')">
             <small *ngIf="hasError('password')" class="text-danger">Mínimo 6 caracteres</small>
          </div>

          <div class="input-group">
            <input 
              type="password" 
              formControlName="confirmPassword" 
              placeholder="Confirmar contraseña"
              class="form-control"
              [class.input-error]="hasError('confirmPassword') || resetForm.errors?.['mismatch']">
             <small *ngIf="resetForm.errors?.['mismatch'] && resetForm.get('confirmPassword')?.touched" class="text-danger">
               Las contraseñas no coinciden
             </small>
          </div>

          <div class="actions">
            <button type="submit" [disabled]="isLoading" class="btn btn-primary">
              <span *ngIf="isLoading">Actualizando...</span>
              <span *ngIf="!isLoading">CAMBIAR CONTRASEÑA</span>
            </button>
          </div>
        </form>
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
    .text-danger { color: #ef476f; font-size: 0.8rem; margin-top: 5px; display: block; }
    .error-alert { background-color: #f8d7da; color: #721c24; padding: 10px; border-radius: 5px; text-align: center; margin-bottom: 15px; }
  `]
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  token = '';

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token') || '';
    
    if (!this.token) {
      this.errorMessage = 'Token inválido o no encontrado.';
    }
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.resetForm.invalid || !this.token) return;

    this.isLoading = true;
    this.errorMessage = '';

    const newPassword = this.resetForm.get('password')?.value;

    this.authService.resetPassword(this.token, newPassword).subscribe({
      next: () => {
        this.isLoading = false;
        alert('Contraseña actualizada correctamente. Ahora puedes iniciar sesión.');
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'El enlace ha expirado o es inválido.';
        console.error(error);
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.resetForm.get(field);
    return !!(control && control.invalid && control.touched);
  }
}