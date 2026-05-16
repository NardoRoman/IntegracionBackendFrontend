import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './register.component.html',
})
export class RegisterComponent {
    registerForm: FormGroup;
    errorMsg = '';
    loading = false;

    constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
        this.registerForm = this.fb.group({
            nombre: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            rol: ['Usuario']
        });
    }

    onSubmit() {
        if (this.registerForm.invalid) return;
        this.loading = true;
        this.errorMsg = '';

        this.authService.register(this.registerForm.value).subscribe({
            next: (res) => {
                if (res.user.rol === 'Administrador') {
                    this.router.navigate(['/admin']);
                } else {
                    this.router.navigate(['/dashboard']);
                }
            },
            error: (err) => {
                this.errorMsg = err.error?.msg || 'Error al registrar al usuario';
                this.loading = false;
            }
        });
    }
}
