import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterModule],
    templateUrl: './app.component.html'
})
export class AppComponent {

    constructor(public router: Router) { } // 👈 FALTA ESTO

    isMobileMenuOpen = false;

    user = {
        nombre: 'Juan Pérez',
        rol: 'Administrador'
    };

    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    logout() {
        console.log('Logout fake');
    }

    isLoginPage() {
        return this.router.url === '/login' || this.router.url === '/';
    }
}