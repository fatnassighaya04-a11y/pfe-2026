import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  nom: string;
  initials: string;
  uid: string;
  email: string;
  role: 'Admin' | 'Gestionnaire' | 'Opérateur' | 'Lecteur';
  derniereConnexion: Date;
  statut: 'Actif' | 'Inactif';
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.scss']
})
export class UsersComponent {
  searchTerm = '';
  selectedRole: string | null = null;
  // Simuler l'utilisateur connecté (admin)
  currentUserRole: 'Admin' | 'Gestionnaire' | 'Opérateur' | 'Lecteur' = 'Admin';
  
  users: User[] = [
    { nom: 'Mohamed Adnin', initials: 'MA', uid: 'USR-001', email: 'm.admin@docuali.com', role: 'Admin', derniereConnexion: new Date('2026-03-18T08:30'), statut: 'Actif' },
    { nom: 'Sonia Ben Ali', initials: 'SB', uid: 'USR-002', email: 's.benali@docuali.com', role: 'Gestionnaire', derniereConnexion: new Date('2026-03-17T14:20'), statut: 'Actif' },
    { nom: 'Karim Trabelsi', initials: 'KT', uid: 'USR-003', email: 'k.trabelsi@docuali.com', role: 'Opérateur', derniereConnexion: new Date('2026-03-16T09:45'), statut: 'Inactif' },
    { nom: 'Rania Mejri', initials: 'RM', uid: 'USR-004', email: 'r.mejri@docuali.com', role: 'Lecteur', derniereConnexion: new Date('2026-03-15T11:10'), statut: 'Actif' },
    { nom: 'Ahmed Ben Salah', initials: 'AB', uid: 'USR-005', email: 'a.salah@docuali.com', role: 'Gestionnaire', derniereConnexion: new Date('2026-03-14T16:30'), statut: 'Actif' },
    { nom: 'Leila Bouaziz', initials: 'LB', uid: 'USR-006', email: 'l.bouaziz@docuali.com', role: 'Opérateur', derniereConnexion: new Date('2026-03-13T10:15'), statut: 'Actif' },
    { nom: 'Mehdi Gharbi', initials: 'MG', uid: 'USR-007', email: 'm.gharbi@docuali.com', role: 'Lecteur', derniereConnexion: new Date('2026-03-12T13:40'), statut: 'Inactif' }
  ];
  
  filteredUsers: User[] = [];
  
  // Modal d'ajout
  showAddModal = false;
  newUser: Partial<User> = {
    nom: '',
    email: '',
    role: 'Gestionnaire',
    statut: 'Actif'
  };

  constructor() {
    this.filterUsers();
  }

  // Vérifier si l'utilisateur connecté est admin
  get isAdmin(): boolean {
    return this.currentUserRole === 'Admin';
  }

  // Compter les utilisateurs par rôle
  getRoleCount(role: string): number {
    return this.users.filter(u => u.role === role).length;
  }

  // Filtrer par rôle
  filterByRole(role: string) {
    this.selectedRole = this.selectedRole === role ? null : role;
    this.filterUsers();
  }

  // Effacer le filtre de rôle
  clearRoleFilter() {
    this.selectedRole = null;
    this.filterUsers();
  }

  // Effacer la recherche
  clearSearch() {
    this.searchTerm = '';
    this.filterUsers();
  }

  // Effacer tous les filtres
  clearAllFilters() {
    this.selectedRole = null;
    this.searchTerm = '';
    this.filterUsers();
  }

  // Filtrer les utilisateurs
  filterUsers() {
    this.filteredUsers = this.users.filter(user => {
      // Filtre par recherche textuelle
      const matchesSearch = this.searchTerm === '' || 
        user.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.uid.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      // Filtre par rôle
      const matchesRole = !this.selectedRole || user.role === this.selectedRole;
      
      return matchesSearch && matchesRole;
    });
  }

  // Vérifier si le formulaire est valide
  isFormValid(): boolean {
    return !!(this.newUser.nom && this.newUser.nom.trim() !== '' && 
              this.newUser.email && this.newUser.email.trim() !== '' && 
              this.newUser.email.includes('@') &&
              this.newUser.role);
  }

  // Ouvrir le modal d'ajout
  openAddUserModal() {
    this.newUser = {
      nom: '',
      email: '',
      role: 'Gestionnaire',
      statut: 'Actif'
    };
    this.showAddModal = true;
  }

  // Fermer le modal
  closeAddUserModal() {
    this.showAddModal = false;
  }

  // Ajouter un utilisateur
  addUser() {
    if (this.isFormValid()) {
      const newId = 'USR-' + String(this.users.length + 1).padStart(3, '0');
      const initials = this.newUser.nom!.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
      
      const user: User = {
        nom: this.newUser.nom!,
        initials: initials,
        uid: newId,
        email: this.newUser.email!,
        role: this.newUser.role as any,
        derniereConnexion: new Date(),
        statut: 'Actif'
      };
      
      this.users.push(user);
      this.filterUsers();
      this.closeAddUserModal();
      
      // Feedback visuel
      alert('✅ Utilisateur ajouté avec succès !');
    }
  }

  // Éditer un utilisateur
  editUser(user: User) {
    alert(`📝 Édition de ${user.nom} (simulation)`);
  }

  // Supprimer un utilisateur
  deleteUser(user: User) {
    if (confirm(`⚠️ Êtes-vous sûr de vouloir supprimer ${user.nom} ?`)) {
      const index = this.users.indexOf(user);
      if (index > -1) {
        this.users.splice(index, 1);
        this.filterUsers();
        alert('🗑️ Utilisateur supprimé avec succès !');
      }
    }
  }

  // Activer/Désactiver un utilisateur
  toggleUserStatus(user: User) {
    user.statut = user.statut === 'Actif' ? 'Inactif' : 'Actif';
    alert(`👤 Utilisateur ${user.statut === 'Actif' ? 'activé' : 'désactivé'} !`);
    this.filterUsers();
  }
}