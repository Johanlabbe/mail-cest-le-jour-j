import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-subscription-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subscription-page.component.html',
  styleUrls: ['./subscription-page.component.scss']
})
export class SubscriptionPageComponent {
  // Utilisation des signals pour le binding
  public userEmail = signal<string>('');

  // Injection de services si nécessaire (ex: SubscriptionService)
  // private subService = inject(SubscriptionService);

  public onSubscribe(): void {
    if (this.userEmail()) {
      console.log('Email envoyé :', this.userEmail());
      // Logique d'appel au service ici
    }
  }

  public changePlan(): void {
    console.log('Redirection vers le changement d’abonnement');
  }
}
