import { Component, inject } from '@angular/core';
import { User } from '../../services/user';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [DatePipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  userService = inject(User);
  users = this.userService.demo;
}
