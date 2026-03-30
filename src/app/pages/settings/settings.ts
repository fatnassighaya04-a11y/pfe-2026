import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss']
})
export class Settings {  // <-- Nom modifié
  settings = {
    organisationName: 'Société ABC Tunisie',
    contactEmail: 'contact@abc.tn',
    phone: '+216 73 000 000',
    country: 'Tunisie',
    autoValidationThreshold: 85,
    defaultLanguage: 'Français',
    emailNotifications: false,
    continuousLearning: false,
    twoFactorAuth: false,
    sessionDuration: 8
  };

  saveSettings() {
    console.log('Paramètres enregistrés', this.settings);
    alert('Paramètres enregistrés avec succès !');
  }

  resetForm() {
    this.settings = {
      organisationName: 'Société ABC Tunisie',
      contactEmail: 'contact@abc.tn',
      phone: '+216 73 000 000',
      country: 'Tunisie',
      autoValidationThreshold: 85,
      defaultLanguage: 'Français',
      emailNotifications: false,
      continuousLearning: false,
      twoFactorAuth: false,
      sessionDuration: 8
    };
  }
}