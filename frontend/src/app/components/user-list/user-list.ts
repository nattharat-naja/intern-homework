import { Component, inject, signal } from '@angular/core';
import { User } from '../../services/user';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-list',
  imports: [DatePipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  userService = inject(User);
  users = toSignal(this.userService.getUsers(), { initialValue: [] });
  roles = ['Employee', 'Admin'];

  getRandomBadge(): string {
    return this.roles[Math.floor(Math.random() * this.roles.length)];
  }
}
