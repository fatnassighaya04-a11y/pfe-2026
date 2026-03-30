import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.scss']
})
export class Analytics {
  totalTraites = 2847;
  evolutionTotal = '+12.4%';
  tauxValidation = 78.3;
  evolutionValidation = '+5.1%';
  tempsMoyen = '4.2s';
  economie = '12 400 TND';

  precisionTypes = [
    { type: 'Factures', precision: 96.8 },
    { type: 'Bons de commande', precision: 94.2 },
    { type: 'Contrats', precision: 91.7 },
    { type: 'Formulaires', precision: 88.5 }
  ];

  erreurs = [
    { type: 'Champ TVA illisible', occurrences: 34 },
    { type: 'Date mal formatée', occurrences: 18 },
    { type: 'Montant ambigu', occurrences: 12 },
    { type: 'Signature non détectée', occurrences: 9 }
  ];

  lineChartData: ChartConfiguration['data'] = {
    labels: ['01/03', '02/03', '03/03', '04/03', '05/03', '06/03', '07/03', '08/03', '09/03', '10/03', '11/03', '12/03', '13/03', '14/03', '15/03', '16/03', '17/03', '18/03', '19/03', '20/03', '21/03', '22/03', '23/03', '24/03', '25/03', '26/03', '27/03', '28/03', '29/03', '30/03', '31/03'],
    datasets: [
      {
        data: [65, 72, 80, 78, 85, 90, 95, 102, 110, 115, 120, 118, 125, 130, 128, 135, 140, 145, 150, 155, 160, 158, 162, 168, 170, 175, 180, 185, 190, 195, 200],
        label: 'Documents',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointBorderColor: '#fff',
        fill: 'origin',
      }
    ]
  };

  lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  lineChartType: ChartType = 'line';
}