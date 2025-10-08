import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { mockedMenuItems } from '../../constants/mocks';
import { RoutingService } from '../../services/routing/routing.service';

@Component({
  selector: 'app-main-layout',
  imports: [
    CommonModule,
    RouterOutlet,
    ButtonModule,
    InputTextModule,
    AvatarModule,
    MenuModule,
    NavbarComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
})
export class MainLayoutComponent {
  routing = inject(RoutingService);
  isCollapsed = false;
  isHidden = false;
  menuItems = mockedMenuItems;

  onResize(event: { target: { innerWidth: number } }) {
    this.updateSidebarState(event.target.innerWidth);
  }

  updateSidebarState(width: number) {
    if (width < 768) {
      this.isHidden = true;
      this.isCollapsed = false;
    } else if (width < 1024) {
      this.isHidden = false;
      this.isCollapsed = true;
    } else {
      this.isHidden = false;
      this.isCollapsed = false;
    }
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
