import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="verification-container">
      <h2>Verificación de Cuenta</h2>
      
      <p *ngIf="isLoading">Verificando tu token...</p>
      
      <div *ngIf="successMessage" class="success">
        <p>✅ {{ successMessage }}</p>
        <p>Serás redirigido al login en breve.</p>
      </div>

      <div *ngIf="errorMessage" class="error">
        <p>❌ {{ errorMessage }}</p>
        <a routerLink="/login">Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`.verification-container { text-align: center; padding: 50px; } .success { color: green; } .error { color: red; }`]
})
export class VerifyEmailComponent implements OnInit {
  isLoading = true;
  successMessage = '';
  errorMessage = '';
  
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    const token = this.route.snapshot.queryParams['token'];

    if (token) {
      this.verifyToken(token);
    } else {
      this.isLoading = false;
      this.errorMessage = 'No se encontró un token de verificación.';
    }
  }

  verifyToken(token: string) {
    this.authService.verifyEmail(token).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = '¡Correo verificado correctamente! Tu cuenta ha sido activada.';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error.message || 'El enlace de verificación es inválido o ha expirado.';
      }
    });
  }
}