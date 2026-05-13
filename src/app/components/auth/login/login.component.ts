import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './login.component.html'
})
export class LoginComponent {
    loginForm: FormGroup;
    loading = false;
    errorMsg = '';

    constructor(private fb: FormBuilder, private router: Router) {
        // Inicializamos el formulario con validaciones básicas
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit() {
        // Si el formulario es inválido, no hacemos nada
        if (this.loginForm.invalid) {
            return;
        }

        // Activamos el spinner de carga en el botón del HTML
        this.loading = true;
        this.errorMsg = '';

        // 👇 Simulamos una petición al backend con un retraso de 1.5 segundos
        setTimeout(() => {
            this.loading = false;

            const email = this.loginForm.get('email')?.value;

            // Opcional: Pequeña lógica para probar cómo se ve el mensaje de error
            if (email === 'error@test.com') {
                this.errorMsg = 'Correo o contraseña incorrectos (Error simulado)';
            } else {
                // Si todo está bien, navegamos directamente a la vista de los reportes
                this.router.navigate(['/dashboard']);
            }
        }, 1500);
    }
}