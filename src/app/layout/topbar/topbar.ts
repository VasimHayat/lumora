import { Component, inject, output } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'lum-topbar',
  templateUrl: './topbar.html',
})
export class Topbar {
  protected theme = inject(ThemeService);

  toggleSidebar = output<void>();
  toggleMobile = output<void>();
}
