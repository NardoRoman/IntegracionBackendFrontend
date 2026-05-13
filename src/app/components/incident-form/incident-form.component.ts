import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-incident-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './incident-form.component.html'
})
export class IncidentFormComponent {
    incidentForm: FormGroup;
    loading = false;
    errorMsg = '';

    // Categorías que se mostrarán en el <select>
    categorias = [
        'Infraestructura',
        'Mantenimiento',
        'Limpieza',
        'Redes',
        'Seguridad',
        'Mobiliario',
        'Otro'
    ];

    constructor(private fb: FormBuilder, private router: Router) {
        // Inicializamos el formulario con las validaciones
        this.incidentForm = this.fb.group({
            titulo: ['', [Validators.required, Validators.minLength(5)]],
            categoria: ['', Validators.required],
            ubicacion: ['', Validators.required],
            descripcion: ['', [Validators.required, Validators.minLength(15)]],
            // La imagen es opcional, por lo que no lleva Validators.required
            imageUrl: ['']
        });
    }

    onSubmit() {
        // Si el formulario no es válido, no procedemos
        if (this.incidentForm.invalid) {
            // Marcamos los campos como "tocados" para que si tuvieras mensajes de error individuales en el HTML, se muestren
            this.incidentForm.markAllAsTouched();
            this.errorMsg = 'Por favor, llena todos los campos obligatorios correctamente.';
            return;
        }

        this.loading = true;
        this.errorMsg = '';

        // Simulamos el envío de datos al backend
        setTimeout(() => {
            this.loading = false;

            const newIncident = this.incidentForm.value;

            // En un entorno real, aquí implementaríamos el servicio que hará: this.http.post('/api/incidentes', newIncident).subscribe(...)

            console.log('¡Reporte Creado (Fake)! Datos a enviar al backend:', newIncident);

            // Simulamos que la petición fue un éxito y regresamos al usuario al Dashboard
            this.router.navigate(['/dashboard']);
        }, 1500); // 1.5 segundos de carga simulada
    }
}