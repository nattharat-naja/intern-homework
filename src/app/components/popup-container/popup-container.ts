import { Component, output, viewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-popup-container',
  imports: [],
  templateUrl: './popup-container.html',
  styleUrl: './popup-container.scss',
})
export class PopupContainer {
  contentVcr = viewChild('vcr', { read: ViewContainerRef });
  closed = output<void>();

  close() {
    this.closed.emit();
  }
}
