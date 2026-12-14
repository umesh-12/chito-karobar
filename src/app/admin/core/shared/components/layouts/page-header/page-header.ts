import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  output,
  signal,
} from '@angular/core';

import { AuthService } from '../../../../../../shared-services/authService/auth.service';
import { AdminloginService } from '../../../../Auth/login/admin-login/admin-login-service';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  host: { '(document:click)': 'userMenuOpen.set(false)' },
})
export class PageHeader implements OnInit {
  private authService = inject(AuthService);
  private adminloginService = inject(AdminloginService);

  menuToggle = output<void>();
  userMenuOpen = signal(false);
  userData: any;

  ngOnInit(): void {
    const userId = this.authService.getUserId();
    if (userId) {
      this.getUserNameById(userId);
    }
  }

  onHamburgerClick() {
    this.menuToggle.emit();
  }

  toggleUserMenu(event: Event) {
    event.stopPropagation();
    this.userMenuOpen.update((open) => !open);
  }

  logout() {
    this.authService.logoutAdmin();
  }

  private getUserNameById(userId: number) {
    this.adminloginService.getuserbyId(userId).subscribe({
      next: (res: any) => (this.userData = res),
      error: (err: any) => console.log(err),
    });
  }
}
