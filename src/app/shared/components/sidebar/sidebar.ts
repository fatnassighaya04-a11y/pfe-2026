// sidebar.ts
import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
  badge?: number;
  roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit {
  currentRoute = '';
  collapsed = false;
  
  user = JSON.parse(localStorage.getItem('user') || '{"name":"Admin","role":"ADMIN","email":"admin@admin.com"}');
  
  navItems: NavItem[] = [
    { label: 'Tableau de bord', route: '/dashboard',  icon: 'dashboard' },
    { label: 'Upload & Extraction', route: '/upload',  icon: 'upload',   badge: 0 },
    { label: 'Documents',         route: '/documents', icon: 'documents', badge: 24 },
    { label: 'Validation',        route: '/validation', icon: 'validation', badge: 5 },
    { label: 'Utilisateurs',      route: '/users',     icon: 'users',    roles: ['ADMIN'] },
    { route: '/analytics', label: 'Analytics', icon: 'analytics', badge: 0 },
    { route: '/api-integrations', label: 'API & Intégrations', icon: 'api', badge: 0 },
    { route: '/settings', label: 'Paramètres', icon: 'settings', badge: 0 },
  ];
  
  constructor(private router: Router) {}
  
  ngOnInit() {
    this.currentRoute = this.router.url;
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => this.currentRoute = e.url);
  }
  
  isActive(route: string): boolean {
    return this.currentRoute.startsWith(route);
  }
  
  canSee(item: NavItem): boolean {
    if (!item.roles) return true;
    return item.roles.includes(this.user?.role);
  }
  
  navigate(route: string) {
    this.router.navigate([route]);
  }
  
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
  
  getInitials(): string {
    return (this.user?.name || 'A').charAt(0).toUpperCase();
  }
}