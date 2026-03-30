import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './documents.html',
  styleUrls: ['./documents.scss']
})
export class Documents {  // <-- Nom modifié
  searchTerm = '';
  currentPage = 1;
  pageSize = 4;
  documents = [
    { id: 'DOC-2847', nom: 'facture_TOTAL_2024_03.pdf', type: 'Facture', taille: '2.4 MB', dateUpload: new Date('2026-03-18T09:14'), traitePar: 'MA (M. Admin)', statut: 'Validé', confiance: 97 },
    { id: 'DOC-2846', nom: 'bon_commande_BC-2892.jpg', type: 'Bon cmd', taille: '1.1 MB', dateUpload: new Date('2026-03-18T08:52'), traitePar: 'SS (S. Ben Ali)', statut: 'En attente', confiance: 72 },
    { id: 'DOC-2845', nom: 'contrat_service_2026.pdf', type: 'Contrat', taille: '5.7 MB', dateUpload: new Date('2026-03-17T15:30'), traitePar: 'MA (M. Admin)', statut: 'Validé', confiance: 91 },
    { id: 'DOC-2844', nom: 'formulaire_RH_050.png', type: 'Formulaire', taille: '890 KB', dateUpload: new Date('2026-03-17T11:20'), traitePar: 'SS (S. Ben Ali)', statut: 'Erreur', confiance: 43 }
  ];
  filteredDocuments = this.documents;

  get totalPages(): number {
    return Math.ceil(this.filteredDocuments.length / this.pageSize);
  }

  filterDocuments() {
    const term = this.searchTerm.toLowerCase();
    this.filteredDocuments = this.documents.filter(doc =>
      doc.nom.toLowerCase().includes(term) ||
      doc.type.toLowerCase().includes(term) ||
      doc.id.toLowerCase().includes(term)
    );
    this.currentPage = 1;
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}