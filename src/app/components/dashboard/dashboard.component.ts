import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
    incidents: any[] = [];
    loading: boolean = true;

    ngOnInit() {
        // Simulamos que pedimos los reportes del usuario apenas carga la pantalla
        this.loadUserIncidents();
    }

    loadUserIncidents() {
        this.loading = true;

        this.incidents = [
            {
                _id: '101',
                titulo: 'Falla en router del laboratorio',
                descripcion: 'El router principal del laboratorio de redes no asigna IPs a los equipos conectados por cable desde esta mañana.',
                categoria: 'Redes',
                ubicacion: 'Laboratorio de Cómputo 3',
                fecha: new Date(Date.now() - 43200000),
                estado: 'En revisión',
                imageUrl: 'https://i.blogs.es/6949f8/router/450_1000.webp'
            },
            {
                _id: '102',
                titulo: 'Cristal roto en puerta principal',
                descripcion: 'La puerta de cristal del acceso norte tiene una estrelladura grande tras el viento de ayer.',
                categoria: 'Infraestructura',
                ubicacion: 'Edificio C - Acceso Norte',
                fecha: new Date(Date.now() - 129600000),
                estado: 'Pendiente',
                imageUrl: 'https://thumbs.dreamstime.com/b/puerta-principal-de-cristal-quebrada-57181358.jpg'
            }
        ];

        this.loading = false;
    }

    // 👇 Reutilizamos la lógica de colores para las etiquetas (badges)
    getStatusClass(estado: string): string {
        switch (estado) {
            case 'Pendiente': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'En revisión': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Resuelto': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    }
}