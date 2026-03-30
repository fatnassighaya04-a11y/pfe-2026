import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-api-integrations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-integrations.html',
  styleUrls: ['./api-integrations.scss']
})
export class ApiIntegrations {
  apiKeys = {
    production: 'sk-live-••••••••••••••••••••••••',
    test: 'sk-test-••••••••••••••••••••••••'
  };

  endpoints = [
    { method: 'POST', endpoint: '/api/v1/documents/upload', description: 'Upload et démarrage extraction', auth: 'OAuth2' },
    { method: 'GET', endpoint: '/api/v1/documents/{id}', description: 'Récupérer un document', auth: 'OAuth2' },
    { method: 'PUT', endpoint: '/api/v1/documents/{id}/extraction', description: 'Résultat extraction JSON', auth: 'OAuth2' },
    { method: 'DELETE', endpoint: '/api/v1/documents/{id}/validate', description: 'Valider / rejeter', auth: 'OAuth2' },
    { method: 'POST', endpoint: '/api/v1/analytics/stats', description: 'Statistiques en temps réel', auth: 'OAuth2' },
    { method: 'POST', endpoint: '/api/v1/webhooks', description: 'Configurer un webhook', auth: 'OAuth2' }
  ];

  connectors = [
    { name: 'SAP Business One', features: 'Sync features', status: 'Actif', connected: true },
    { name: 'Oracle NetSuite', features: 'Sync features', status: 'Inactif', connected: false },
    { name: 'Microsoft Dynamics', features: 'Sync features', status: 'Actif', connected: true }
  ];

  apiStats = {
    totalCalls: 48204,
    avgLatency: 142,
    errors4xx: 384,
    errors5xx: 23
  };

  copyKey(key: string) {
    navigator.clipboard.writeText(key).then(() => {
      alert('Clé copiée !');
    });
  }

  regenerateKey(type: string) {
    alert(`Régénération de la clé ${type} (simulation)`);
  }
}
