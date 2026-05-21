import { Component, inject, signal, ViewContainerRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './components/nav/nav';
import { Popup } from './services/popup';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  vcr = inject(ViewContainerRef);
  protected readonly title = signal('YOURLOGO');
  popupService = inject(Popup);

  ngAfterViewInit() {
    this.popupService.registerContainer(this.vcr);
  }
}
