import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IncidentService } from '../../services/incident.service';

@Component({
    selector: 'app-incident-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './incident-form.component.html',
})
export class IncidentFormComponent {
    incidentForm: FormGroup;
    errorMsg = '';
    loading = false;
    categorias = ['Mantenimiento', 'Seguridad', 'Limpieza', 'Tecnología', 'Otro'];

    constructor(
        private fb: FormBuilder, 
        private incidentService: IncidentService, 
        private router: Router,
        private cdr: ChangeDetectorRef
    ) {
        this.incidentForm = this.fb.group({
            titulo: ['', Validators.required],
            descripcion: ['', Validators.required],
            categoria: ['', Validators.required],
            ubicacion: ['', Validators.required],
            imageUrl: [''] // Es opcional y string
        });
    }

    onSubmit() {
        if (this.incidentForm.invalid) return;
        this.loading = true;
        this.errorMsg = '';

        this.incidentService.createIncident(this.incidentForm.value).subscribe({
            next: () => {
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.errorMsg = err.error?.msg || 'Error al reportar el incidente';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }
}
