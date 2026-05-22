import { ComponentRef, Injectable, Type, ViewContainerRef } from '@angular/core';
import { PopupContainer } from '../components/popup-container/popup-container';

@Injectable({
  providedIn: 'root',
})
export class Popup {
  private vcr?: ViewContainerRef;
  private popupRef?: ComponentRef<PopupContainer>;

  registerContainer(vcr: ViewContainerRef) {
    this.vcr = vcr;
  }

  open(content: Type<any>) {
    if (!this.vcr || this.popupRef) return;
    this.popupRef = this.vcr.createComponent(PopupContainer);
    const contentRef = this.popupRef.instance.contentVcr()!.createComponent(content);

    this.popupRef.instance.closed.subscribe(() => {
      this.close();
    });

    contentRef.instance.closed.subscribe(() => {
      this.close();
    });

    document.body.style.overflow = 'hidden';
  }

  close() {
    this.popupRef?.destroy();
    this.popupRef = undefined;
    document.body.style.overflow = '';
  }
}
