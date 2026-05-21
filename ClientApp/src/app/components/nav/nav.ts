import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  //  can't change color of logo because i can save just only png not svg.
  // so active class won't work with logos
  linkInfoSec1 = [
    {
      icon: 'dashboard-icon.png',
      label: 'Dashboard',
      url: 'dashboard',
    },
    {
      icon: 'users-icon.png',
      label: 'Users',
      url: 'users',
    },
    {
      icon: 'documents-icon.png',
      label: 'Documents',
      url: 'documents',
    },
    {
      icon: 'photos-icon.png',
      label: 'Photos',
      url: 'photos',
    },
    {
      icon: 'hierarchy-icon.png',
      label: 'Hierarchy',
      url: 'hierarchy',
    },
  ];

  linkInfoSec2 = [
    {
      icon: 'message-icon.png',
      label: 'Message',
      url: 'message',
    },
    {
      icon: 'help-icon.png',
      label: 'Help',
      url: 'help',
    },
    {
      icon: 'setting-icon.png',
      label: 'Setting',
      url: 'setting',
    },
  ];

  router = inject(Router);
  currentUrl = signal('');

  constructor() {
    this.currentUrl.set(this.router.url);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl.set(event.urlAfterRedirects);
      }
    });
  }
}
