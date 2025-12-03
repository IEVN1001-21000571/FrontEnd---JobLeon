import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  private router = inject(Router);
  private adminService = inject(AdminService);

  activeTab: string = 'users';
  searchTerm: string = '';

  users: any[] = [];
  reviews: any[] = [];
  faqs: any[] = [];
  
  newFaq = { question: '', answer: '' };

  newAdmin = {
    name: '',
    email: '',
    password: '',
    role: 'admin'
  };

  ngOnInit() {
    this.checkAdminAccess();
  }

  checkAdminAccess() {

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.role === 'admin') {
        this.loadData();
      } else {
        this.router.navigate(['/dashboard']);
      }
    } else {
      this.router.navigate(['/login']);
    }
  }

  loadData() {
    this.adminService.getUsers().subscribe(data => this.users = data);
    this.adminService.getReviews().subscribe(data => this.reviews = data);
    this.adminService.getFaqs().subscribe(data => this.faqs = data);
  }

  switchTab(tab: string) {
    this.activeTab = tab;
    this.searchTerm = '';
  }
  
  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  get filteredUsers() {
    if (!this.searchTerm) return this.users;
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user => 
      user.name.toLowerCase().includes(term) || 
      user.email.toLowerCase().includes(term) ||
      user.role.toLowerCase().includes(term)
    );
  }

  get filteredReviews() {
    if (!this.searchTerm) return this.reviews;
    const term = this.searchTerm.toLowerCase();
    return this.reviews.filter(review => 
      review.client.toLowerCase().includes(term) || 
      review.professional.toLowerCase().includes(term) ||
      review.comment.toLowerCase().includes(term)
    );
  }

  get filteredFaqs() {
    if (!this.searchTerm) return this.faqs;
    const term = this.searchTerm.toLowerCase();
    return this.faqs.filter(faq => 
      faq.question.toLowerCase().includes(term) ||
      faq.answer.toLowerCase().includes(term)
    );
  }


  toggleUserStatus(user: any) {
    const newStatus = !user.is_active;
    this.adminService.toggleUserStatus(user.id, newStatus).subscribe({
      next: () => { user.is_active = newStatus; },
      error: (err) => { console.error(err); alert('Error al actualizar'); }
    });
  }

  toggleReviewVisibility(review: any) {
    const newVisibility = !review.is_visible;
    this.adminService.toggleReviewVisibility(review.id, newVisibility).subscribe({
      next: () => { review.is_visible = newVisibility; },
      error: (err) => console.error(err)
    });
  }

  addFaq() {
    if(this.newFaq.question && this.newFaq.answer) {
      this.adminService.addFaq(this.newFaq.question, this.newFaq.answer).subscribe({
        next: (response) => {
          this.faqs.push(response.faq || { question: this.newFaq.question, answer: this.newFaq.answer });
          this.newFaq = { question: '', answer: '' };
        },
        error: (err) => alert('Error guardando FAQ')
      });
    }
  }

  registerNewAdmin() {
    if (!this.newAdmin.name || !this.newAdmin.email || !this.newAdmin.password) {
      alert('Por favor completa todos los campos');
      return;
    }

    this.adminService.createAdmin(this.newAdmin).subscribe({
      next: (response) => {
        alert('Administrador creado exitosamente');
        
        this.loadData(); 
        
        this.newAdmin = { name: '', email: '', password: '', role: 'admin' };
        
        this.switchTab('users');
      },
      error: (err) => {
        console.error(err);
        alert('Error al crear administrador: ' + (err.error?.error || 'Error desconocido'));
      }
    });
  }
}