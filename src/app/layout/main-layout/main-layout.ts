import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';

@Component({
  selector: 'lum-main-layout',
  imports: [RouterOutlet, Sidebar, Topbar],
  templateUrl: './main-layout.html',
})
export class MainLayout {
  /** Desktop: collapse to icon rail. */
  collapsed = signal(false);
  /** Mobile: slide-in drawer open. */
  mobileOpen = signal(false);

  toggleCollapsed() {
    this.collapsed.update((v) => !v);
  }

  toggleMobile() {
    this.mobileOpen.update((v) => !v);
  }

  closeMobile() {
    this.mobileOpen.set(false);
  }
}
