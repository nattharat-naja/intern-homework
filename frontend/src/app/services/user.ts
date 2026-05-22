import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {
    private apiUrl = 'http://localhost:5281/api';
  httpClient = inject(HttpClient)
  
  getUsers(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/User`);
  }
  demo = [
    {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Super Admin',
    },
    {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
        {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
        {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
        {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
        {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
        {
      name: 'david',
      emial: 'da',
      createAt: new Date(),
      role: 'lorem',
      badge: 'Employee',
    },
  ];
}
