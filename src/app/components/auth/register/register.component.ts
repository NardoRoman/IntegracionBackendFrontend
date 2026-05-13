import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './register.component.html'
})
export class RegisterComponent {
    registerForm: FormGroup;
    loading = false;
    errorMsg = '';

    constructor(private fb: FormBuilder, private router: Router) {
        // Inicializamos el formulario con los tres campos que tienes en tu HTML
        this.registerForm = this.fb.group({
            nombre: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    onSubmit() {
        // Si el formulario no es válido (ej. falta el nombre o el correo está mal), detenemos la ejecución
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched(); // Marca los campos para mostrar errores si los tuvieras configurados
            return;
        }

        // Activamos el estado de carga para mostrar el spinner en el botón
        this.loading = true;
        this.errorMsg = '';

        // 👇 Simulamos la petición de registro al backend con un retraso de 1.5 segundos
        setTimeout(() => {
            this.loading = false;

            const formValues = this.registerForm.value;

            // Opcional: Simulamos un error si intentan registrar un correo específico
            if (formValues.email === 'existe@test.com') {
                this.errorMsg = 'Este correo ya está registrado (Error simulado)';
            } else {
                // Si todo sale bien, simulamos que se guardó y lo mandamos al login (o al dashboard directamente)
                console.log('Usuario registrado (Fake):', formValues);
                this.router.navigate(['/login']);
            }
        }, 1500);
    }
}