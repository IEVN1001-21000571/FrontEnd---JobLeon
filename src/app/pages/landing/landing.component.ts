import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit, OnDestroy {
  categories: any[] = [];
  private profileService = inject(ProfileService);
  
  currentSlide = 0;
  slides = [
    {
      image: '/1.png',
      title: 'Encuentra al experto ideal',
      subtitle: 'Plomeros, electricistas y carpinteros verificados a un clic de distancia.',
      ctaText: 'Buscar Servicio',
      ctaLink: '/search'
    },
    {
      image: '/2.png',
      title: 'Haz crecer tu negocio',
      subtitle: '¿Eres un profesional? Regístrate gratis y consigue más clientes hoy mismo.',
      ctaText: 'Ofrecer Servicios',
      ctaLink: '/register'
    },
    {
      image: '/3.png',
      title: 'Confianza y Seguridad',
      subtitle: 'Revisa reseñas reales y calificaciones antes de contratar.',
      ctaText: 'Ver Reputación',
      ctaLink: '/search'
    },
    {
      image: '/4.png',
      title: 'Haz crecer tu negocio',
      subtitle: '¿Eres un profesional? Regístrate gratis y consigue más clientes hoy mismo.',
      ctaText: 'Ofrecer Servicios',
      ctaLink: '/register'
    }
  ];
  
  intervalId: any;

  ngOnInit() {
    this.startCarousel();

    this.profileService.getCategories().subscribe(cats => {
      const top4 = cats.slice(0, 4);

      const serviceImages = [
        '/plomeria.png',
        '/electricidad.png',
        '/carpinteria.png',
        '/limpieza.png'
      ];

      this.categories = top4.map((cat, index) => {
        return {
          ...cat,                      
          image: serviceImages[index]  
        };
      });
      
    });
  }
  ngOnDestroy() { if (this.intervalId) clearInterval(this.intervalId); }

  startCarousel() {
    this.intervalId = setInterval(() => { this.nextSlide(); }, 5000);
  }

  nextSlide() { this.currentSlide = (this.currentSlide + 1) % this.slides.length; }

  setSlide(index: number) {
    this.currentSlide = index;
    clearInterval(this.intervalId);
    this.startCarousel();
  }
}