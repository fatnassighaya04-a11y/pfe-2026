import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  BarController,
  BarElement,
  DoughnutController,
  ArcElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler
} from 'chart.js';

// Enregistrement obligatoire des composants Chart.js
// Sans ça, les graphiques restent vides
Chart.register(
  LineController,
  LineElement,
  PointElement,
  BarController,
  BarElement,
  DoughnutController,
  ArcElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler
);
export interface KpiCard {
  label: string;
  value: string;
  delta: string;
  deltaUp: boolean;
  icon: string;
  color: string;
}
 
export interface RecentDocument {
  id: string;
  name: string;
  type: string;
  status: 'validated' | 'pending' | 'rejected';
  confidence: number;
  date: string;
  pages: number;}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,      // For *ngIf and *ngFor
    RouterLink,        // For routerLink
    BaseChartDirective  
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit{
  today = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

kpiCards: KpiCard[] = [
  { 
    label: 'Documents', 
    value: '1 284', 
    delta: '+12% ce mois', 
    deltaUp: true,  
    icon: 'docs',    
    color: '#6C63FF' 
  },
  { 
    label: 'Extractions', 
    value: '1 198', 
    delta: '+8% vs mois', 
    deltaUp: true,  
    icon: 'success', 
    color: '#00D4A1' 
  },
  { 
    label: 'Validés', 
    value: '1 043',  
    delta: '+5% vs mois', 
    deltaUp: true, 
    icon: 'pending', 
    color: '#FFB84C' 
  },
  { 
    label: 'Score moyen', 
    value: '94.2%',   
    delta: '+2.1% vs mois', 
    deltaUp: true, 
    icon: 'time',    
    color: '#FF6B6B' 
  },
];
 
  recentDocuments: RecentDocument[] = [
    { id: 'DOC-0091', name: 'Facture_Acme_Nov2024.pdf',    type: 'Facture',       status: 'validated', confidence: 97, date: '15/03/2026', pages: 2 },
    { id: 'DOC-0090', name: 'BonCommande_XYZ_045.pdf',     type: 'Bon commande',  status: 'pending',   confidence: 82, date: '15/03/2026', pages: 1 },
    { id: 'DOC-0089', name: 'Contrat_Maintenance_2024.pdf',type: 'Contrat',       status: 'validated', confidence: 95, date: '14/03/2026', pages: 8 },
    { id: 'DOC-0088', name: 'Formulaire_RH_Employe12.jpg', type: 'Formulaire RH', status: 'rejected',  confidence: 41, date: '14/03/2026', pages: 1 },
    { id: 'DOC-0087', name: 'Facture_Fournisseur_B.png',   type: 'Facture',       status: 'validated', confidence: 91, date: '13/03/2026', pages: 1 },
    { id: 'DOC-0086', name: 'BonCommande_Alpha_031.pdf',   type: 'Bon commande',  status: 'pending',   confidence: 76, date: '13/03/2026', pages: 3 },
  ];
 
  // ── LINE CHART: évolution mensuelle ─────────────────
  lineChartData: ChartData<'line'> = {
    labels: ['Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar'],
    datasets: [
      {
        label: 'Documents extraits',
        data: [680, 820, 740, 950, 1100, 1284],
        borderColor: '#6C63FF',
        backgroundColor: 'rgba(108,99,255,0.08)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#6C63FF',
        pointBorderColor: '#161820',
        pointBorderWidth: 2,
      },
      {
        label: 'Validés manuellement',
        data: [120, 95, 110, 80, 65, 37],
        borderColor: '#FFB84C',
        backgroundColor: 'rgba(255,184,76,0.06)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#FFB84C',
        pointBorderColor: '#161820',
        pointBorderWidth: 2,
      }
    ]
  };
 
  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#7a7a8c', font: { size: 12 }, boxWidth: 12, padding: 16 }
      },
      tooltip: {
        backgroundColor: '#1e2029',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#e8e8f0',
        bodyColor: '#9a9ab0',
        padding: 12,
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#5a5a6c', font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#5a5a6c', font: { size: 11 } }
      }
    }
  };
 
  // ── DOUGHNUT CHART: répartition par type ────────────
  doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Factures', 'Bons commande', 'Contrats', 'Formulaires', 'Autres'],
    datasets: [{
      data: [487, 312, 198, 164, 123],
      backgroundColor: ['#6C63FF', '#00D4A1', '#FFB84C', '#FF6B6B', '#4a4a6c'],
      borderColor: '#161820',
      borderWidth: 3,
      hoverBorderWidth: 0,
    }]
  };
 
  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#7a7a8c', font: { size: 12 }, padding: 14, boxWidth: 10 }
      },
      tooltip: {
        backgroundColor: '#1e2029',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#e8e8f0',
        bodyColor: '#9a9ab0',
        padding: 12,
      }
    }
  };
 
  // ── BAR CHART: score de confiance moyen ─────────────
  barChartData: ChartData<'bar'> = {
    labels: ['Factures', 'Bons cmd', 'Contrats', 'Formulaires', 'Autres'],
    datasets: [{
      label: 'Score moyen (%)',
      data: [93, 87, 91, 72, 85],
      backgroundColor: [
        'rgba(108,99,255,0.7)',
        'rgba(0,212,161,0.7)',
        'rgba(108,99,255,0.7)',
        'rgba(255,107,107,0.7)',
        'rgba(74,74,108,0.7)',
      ],
      borderRadius: 6,
      borderSkipped: false,
    }]
  };
 
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e2029',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#e8e8f0',
        bodyColor: '#9a9ab0',
        padding: 12,
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#5a5a6c', font: { size: 11 } }
      },
      y: {
        max: 100,
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: {
          color: '#5a5a6c', font: { size: 11 },
          callback: (v) => v + '%'
        }
      }
    }
  };
 
  ngOnInit() {}
 
  getStatusClass(status: string): string {
    return { validated: 'status-ok', pending: 'status-warn', rejected: 'status-err' }[status] || '';
  }
 
  getStatusLabel(status: string): string {
    return { validated: 'Validé', pending: 'En attente', rejected: 'Rejeté' }[status] || '';
  }
 
  getConfidenceClass(score: number): string {
    if (score >= 85) return 'conf-high';
    if (score >= 60) return 'conf-mid';
    return 'conf-low';
  }
}