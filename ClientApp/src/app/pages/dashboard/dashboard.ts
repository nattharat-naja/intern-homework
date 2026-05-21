import { Component, inject } from '@angular/core';
import { UserList } from '../../components/user-list/user-list';
import { Pagination } from '../../components/pagination/pagination';
import { Popup } from '../../services/popup';
import { AddUser } from '../add-user/add-user';

@Component({
  selector: 'app-dashboard',
  imports: [UserList, Pagination],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  popupService = inject(Popup);

  openPopup() {
    this.popupService.open(AddUser);
  }
}
