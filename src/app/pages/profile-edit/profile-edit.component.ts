import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './profile-edit.component.html',
  styleUrl: './profile-edit.component.css' 
})
export class ProfileEditComponent implements OnInit {
  profileForm: FormGroup;
  categories: any[] = [];
  isLoading = false;
  successMessage = '';
  userId: number | null = null;
  currentUser: any = null;

  selectedFile: File | null = null;
  currentPhotoUrl: string = '';

  portfolioImages: any[] = [];
  newPortfolioFiles: File[] = [];
  newPortfolioPreviews: string[] = [];

  private fb = inject(FormBuilder);
  private profileService = inject(ProfileService);
  private router = inject(Router);

  constructor() {
    this.profileForm = this.fb.group({
      category_id: ['', Validators.required],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      photo_url: ['']
    });
  }

  ngOnInit() {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const userObj = JSON.parse(userJson);
      this.userId = userObj.id;
      this.currentUser = userObj;
    } else {
      this.router.navigate(['/login']);
      return;
    }

    this.profileService.getCategories().subscribe(cats => {
      this.categories = cats;
    });

    if (this.userId) {
      this.profileService.getProfile(this.userId).subscribe(response => {
        if (response.exists) {
          this.profileForm.patchValue({
            category_id: response.category_id,
            phone: response.phone,
            description: response.description
          });
          
          if (response.photo_url) {
            this.currentPhotoUrl = response.photo_url;
          }

          if (response.portfolio) {
            this.portfolioImages = response.portfolio;
          }
        }
      });
    }
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onPortfolioSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const files = event.target.files;
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        this.newPortfolioFiles.push(file);

        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.newPortfolioPreviews.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  removeNewPortfolioImage(index: number) {
    this.newPortfolioFiles.splice(index, 1);
    this.newPortfolioPreviews.splice(index, 1);
  }

  deletePortfolioImage(imageId: number) {
    if (confirm('¿Estás seguro de que quieres eliminar esta imagen de tu portafolio?')) {
      this.profileService.deletePortfolioImage(imageId).subscribe({
        next: () => {
          this.portfolioImages = this.portfolioImages.filter(img => img.id !== imageId);
        },
        error: (err) => {
          alert('Error al eliminar imagen: ' + err.message);
        }
      });
    }
  }

  onSubmit() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';

    const formData = new FormData();
    formData.append('category_id', this.profileForm.get('category_id')?.value);
    formData.append('phone', this.profileForm.get('phone')?.value);
    formData.append('description', this.profileForm.get('description')?.value);
    
    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    this.newPortfolioFiles.forEach((file) => {
      formData.append('portfolio_photos', file);
    });

    if (this.userId) {
      this.profileService.saveProfile(this.userId, formData).subscribe({
        next: (res) => {
          this.isLoading = false;
          this.successMessage = '¡Tu perfil y portafolio se han actualizado correctamente!';
          
          if (res.photo_url) {
            this.currentPhotoUrl = res.photo_url;
            this.selectedFile = null; 
          }

          if (res.portfolio) {
            this.portfolioImages = res.portfolio;
            this.newPortfolioFiles = [];
            this.newPortfolioPreviews = [];
          }
        },
        error: (err) => {
          this.isLoading = false;
          alert('Error al guardar: ' + (err.error?.error || err.message));
        }
      });
    }
  }

  hasError(field: string): boolean {
    const control = this.profileForm.get(field);
    return !!(control && control.invalid && control.touched);
  }
}