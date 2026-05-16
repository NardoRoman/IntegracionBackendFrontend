import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterModule],
    templateUrl: './app.component.html',
})
export class AppComponent {
    title = 'Incidentes Universitarios';

    isMobileMenuOpen = false;

    constructor(public authService: AuthService) { }

    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    logout() {
        this.authService.logout();
        window.location.reload();
    }
}
