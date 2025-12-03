import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FaqService, Faq } from '../../services/faq.service';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './support.component.html',
  styleUrl: './support.component.css'
})
export class SupportComponent implements OnInit {
  faqs: Faq[] = [];
  private faqService = inject(FaqService);

  ngOnInit() {
    this.faqService.getFaqs().subscribe({
      next: (data) => {
        this.faqs = data.map(f => ({ ...f, isOpen: false }));
      },
      error: (err) => console.error('Error cargando FAQs', err)
    });
  }

  toggleFaq(faq: Faq) {
    faq.isOpen = !faq.isOpen;
  }
}