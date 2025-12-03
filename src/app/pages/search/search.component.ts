import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchService, ProfessionalResult } from '../../services/search.service';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {
  selectedCategory: string = '';
  selectedRating: number = 0;
  
  categories: any[] = [];
  professionals: any[] = []; 
  isLoading: boolean = false;
  currentUser: any = null;

  private searchService = inject(SearchService);
  private profileService = inject(ProfileService);

  ngOnInit() {
    this.profileService.getCategories().subscribe(cats => {
      this.categories = cats;
    });
    this.loadUser();

    this.onSearch();
  }

  loadUser() {
    const userStored = localStorage.getItem('currentUser');
    if (userStored) {
      this.currentUser = JSON.parse(userStored);
    }
  }
  onSearch() {
    this.isLoading = true;
    this.searchService.searchPros(this.selectedCategory, this.selectedRating)
      .subscribe({
        next: (results) => {
          this.professionals = results;
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
        }
      });
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.round(rating) ? 1 : 0);
  }
}