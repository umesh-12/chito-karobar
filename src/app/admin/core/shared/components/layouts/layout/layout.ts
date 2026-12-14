import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PageHeader } from '../page-header/page-header';
import { PageSidebar } from '../page-sidebar/page-sidebar';


@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, PageHeader, PageSidebar],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  collapsed = signal(false); // desktop
  mobileOpen = signal(false); // phone and tablet

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.mobileOpen.set(false));
  }

  toggleSidebar() {
    const small = window.matchMedia('(max-width: 991px)').matches;
    const state = small ? this.mobileOpen : this.collapsed;
    state.update((v) => !v);
  }
}
