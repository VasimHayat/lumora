import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_SECTIONS } from '../nav';

@Component({
  selector: 'lum-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  /** When collapsed, only icons are shown (desktop) or the drawer is hidden (mobile). */
  collapsed = input(false);
  /** Mobile overlay open state. */
  mobileOpen = input(false);
  /** Emitted when a nav item is clicked (so mobile drawer can close). */
  navigate = output<void>();

  readonly sections = NAV_SECTIONS;
}
