import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-validation-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './validation-list.html',
  styleUrls: ['./validation-list.scss']
})
export class ValidationList {
  documents = [
    { id: 'DOC-2846', nom: 'bon_commande_BC-2892.jpg', type: 'Bon cmd', dateUpload: new Date('2026-03-18T08:52'), statut: 'En attente', confiance: 72 },
    { id: 'DOC-2844', nom: 'formulaire_RH_050.png', type: 'Formulaire', dateUpload: new Date('2026-03-17T11:20'), statut: 'Erreur', confiance: 43 }
  ];
}
