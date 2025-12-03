import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ReviewsService } from '../../services/reviews.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './profile-detail.component.html',
  styleUrl: './profile-detail.component.css'
})
export class ProfileDetailComponent implements OnInit {
  profile: any = null;
  reviews: any[] = [];
  reviewForm: FormGroup;
  
  isLoading = true;
  isSubmitting = false;
  
  currentUser: any = null;
  showReviewForm = false;

  lightboxImage: string | null = null;

  private route = inject(ActivatedRoute);
  private reviewsService = inject(ReviewsService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  constructor() {
    this.reviewForm = this.fb.group({
      rating: [5, Validators.required],
      comment: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    const profileId = Number(this.route.snapshot.paramMap.get('id'));
    
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      
      if (this.currentUser) {
        this.showReviewForm = this.currentUser.role === 'client';
      } else {
        this.currentUser = null;
        this.showReviewForm = false;
      }
    });

    if (profileId) {
      this.loadData(profileId);
    }
  }

  loadData(id: number) {
    this.isLoading = true;
    this.reviewsService.getPublicProfile(id).subscribe({
      next: (data) => {
        this.profile = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });

    this.loadReviews(id);
  }

  loadReviews(id: number) {
    this.reviewsService.getReviews(id).subscribe(data => {
      this.reviews = data;
    });
  }

  submitReview() {
    if (this.reviewForm.invalid || !this.currentUser) return;

    this.isSubmitting = true;
    const reviewData = {
      client_id: this.currentUser.id,
      professional_id: this.profile.id,
      rating: this.reviewForm.value.rating,
      comment: this.reviewForm.value.comment
    };

    this.reviewsService.addReview(reviewData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.reviewForm.reset({ rating: 5 });
        this.loadReviews(this.profile.id);
        alert('¡Gracias por tu opinión!');
      },
      error: (err) => {
        this.isSubmitting = false;
        alert('Error: ' + err.message);
      }
    });
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
  
  openLightbox(imageUrl: string) {
    const finalUrl = imageUrl.startsWith('http') 
      ? imageUrl 
      : 'http://localhost:5000/uploads/' + imageUrl;
      
    this.lightboxImage = finalUrl;
  }

  closeLightbox() {
    this.lightboxImage = null;
  }
}