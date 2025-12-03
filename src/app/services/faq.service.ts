import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Faq {
  id: number;
  question: string;
  answer: string;
  isOpen?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/faqs';

  getFaqs(): Observable<Faq[]> {
    return of([
      { id: 1, question: '¿Cómo contacto a un profesional?', answer: 'Puedes usar el botón de contacto en su perfil o llamarlos directamente si su número es público.' },
      { id: 2, question: '¿Tiene costo usar JobLeon?', answer: 'Para los clientes es totalmente gratuito. Los profesionales pagan una pequeña suscripción mensual.' },
      { id: 3, question: 'Olvidé mi contraseña', answer: 'Ve al login y pulsa en "Recuperar contraseña". Te enviaremos un correo.' },
      { id: 4, question: '¿Cómo verifican a los profesionales?', answer: 'Revisamos su identificación oficial y antecedentes antes de darles la insignia de "Verificado".' }
    ]);
  }
}