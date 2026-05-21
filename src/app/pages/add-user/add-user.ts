import { Component, inject, output, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-add-user',
  imports: [],
  templateUrl: './add-user.html',
  styleUrl: './add-user.scss',
})
export class AddUser {
  closed = output<void>();

  close() {
    this.closed.emit();
  }
}
