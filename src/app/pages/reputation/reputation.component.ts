import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ReviewsService } from '../../services/reviews.service';

@Component({
  selector: 'app-reputation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reputation.component.html',
  styleUrl: './reputation.component.css'
})
export class ReputationComponent implements OnInit {
  
  isLoading = true;
  stats: any = null;
  reviews: any[] = [];
  
  starDistribution: any[] = [];

  private authService = inject(AuthService);
  private reviewsService = inject(ReviewsService);

  ngOnInit() {
    const currentUser = this.authService.currentUserValue;

    if (currentUser && currentUser.role === 'professional') {
      this.loadData(currentUser.id);
    } else {
      this.isLoading = false;
    }
  }

  loadData(userId: number) {
    this.reviewsService.getReviews(userId).subscribe({
      next: (data) => {
        this.reviews = data;
        this.calculateStats(data);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error cargando reseñas', err);
        this.isLoading = false;
      }
    });
  }

  calculateStats(reviews: any[]) {
    if (reviews.length === 0) {
      this.stats = {
        average_rating: 0,
        total_reviews: 0
      };
      this.starDistribution = [];
      return;
    }

    const totalSum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = totalSum / reviews.length;

    this.stats = {
      average_rating: avg,
      total_reviews: reviews.length
    };

    const counts: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    reviews.forEach(r => {
      const rounded = Math.round(r.rating);
      if (counts[rounded] !== undefined) {
        counts[rounded]++;
      }
    });

    this.starDistribution = [5, 4, 3, 2, 1].map(star => {
      const count = counts[star];
      const percentage = (count / reviews.length) * 100;

      return {
        star: star,
        count: count,
        percentage: percentage
      };
    });
  }

  getStars(rating: number): number[] {
    const rounded = Math.round(rating);
    return Array(5).fill(0).map((_, i) => i < rounded ? 1 : 0);
  }
}