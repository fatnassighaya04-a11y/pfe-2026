import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-validation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './validation.html',
  styleUrls: ['./validation.scss']
})
export class Validation {
  // Données simulées correspondant à la capture
  document = {
    id: 'DOC-2847',
    nom: 'facture_TOTAL_2024_03.pdf',
    apercu: 'Aperçu du document', // On pourrait mettre une image ou un iframe
    champs: [
      { label: 'FACTURE N°', valeur: 'INV-2024-0312' },
      { label: 'Date', valeur: '15/03/2026' },
      { label: 'N° Facture', valeur: 'INV-2024-0312' },
      { label: 'Date', valeur: '15/03/2026' },
      { label: 'Fournisseur', valeur: 'TOTAL ÉNERGIES SA' },
      { label: 'Client', valeur: 'Société ABC Tunisie' },
      { label: 'Adresse', valeur: 'Route de Sfax, Sousse 4000' },
      { label: 'TVA', valeur: '146.30 TND' },
      { label: 'Total TTC', valeur: '916.30 TND' },
      { label: 'N° TVA', valeur: 'FR 12 345 678 901' }
    ],
    historique: [
      { time: '09:14:02', action: 'Document uploadé et mis en file d\'attente' },
      { time: '09:14:05', action: 'OCR démarré — Google Gemini Vision API' },
      { time: '09:14:09', action: 'Extraction des champs structurés terminées (8 champs)' },
      { time: '09:14:10', action: 'Validation automatique — score 97% ≥ seuil 85%' },
      { time: '09:14:11', action: 'Webhook ERP envoyé — réponse 200 OK' }
    ],
    confiance: 97
  };

  approuver() {
    alert('Document approuvé !');
  }

  exporterJSON() {
    const dataStr = JSON.stringify(this.document.champs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `document_${this.document.id}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  exporterCSV() {
    const headers = this.document.champs.map(c => c.label).join(',');
    const values = this.document.champs.map(c => `"${c.valeur}"`).join(',');
    const csv = `${headers}\n${values}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `document_${this.document.id}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
