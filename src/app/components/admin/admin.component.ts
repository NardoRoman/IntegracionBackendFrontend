import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentService } from '../../services/incident.service';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin.component.html',
})
export class AdminComponent implements OnInit {
    incidents: any[] = [];
    filteredIncidents: any[] = [];
    loading = true;

    // Tabs/Filtros
    currentFilter: 'Todos' | 'Pendiente' | 'En revisión' | 'Resuelto' = 'Todos';

    // Modal
    selectedIncident: any = null;
    isModalOpen = false;

    constructor(
        private incidentService: IncidentService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.loadAllIncidents();
    }

    loadAllIncidents() {
        this.loading = true;
        this.incidentService.getAllIncidents().subscribe({
            next: (data) => {
                this.incidents = data;
                this.applyFilter(this.currentFilter);
                this.loading = false;

                // Si hay un modal abierto, recargar su info
                if (this.selectedIncident) {
                    this.selectedIncident = this.incidents.find(i => i._id === this.selectedIncident._id);
                }
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Error cargando todos los incidentes', err);
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    applyFilter(filter: 'Todos' | 'Pendiente' | 'En revisión' | 'Resuelto') {
        this.currentFilter = filter;
        if (filter === 'Todos') {
            this.filteredIncidents = [...this.incidents];
        } else {
            this.filteredIncidents = this.incidents.filter(inc => inc.estado === filter);
        }
        this.cdr.detectChanges();
    }

    // Acciones de estado
    updateStatus(id: string, newStatus: string) {
        this.incidentService.updateIncidentStatus(id, newStatus).subscribe({
            next: () => {
                this.loadAllIncidents();
            },
            error: (err) => {
                console.error('Error actualizando estado', err);
            }
        });
    }

    // Eliminar
    deleteIncident(id: string) {
        if (confirm('¿Estás seguro de que deseas eliminar este incidente permanentemente?')) {
            this.incidentService.deleteIncident(id).subscribe({
                next: () => {
                    this.closeModal();
                    this.loadAllIncidents();
                },
                error: (err) => {
                    console.error('Error eliminando incidente', err);
                }
            });
        }
    }

    // Control de Modal
    openModal(incident: any) {
        this.selectedIncident = incident;
        this.isModalOpen = true;
        document.body.style.overflow = 'hidden'; // Evita scroll de fondo
        this.cdr.detectChanges();
    }

    closeModal() {
        this.isModalOpen = false;
        this.selectedIncident = null;
        document.body.style.overflow = 'auto';
        this.cdr.detectChanges();
    }

    getStatusClass(status: string) {
        switch (status) {
            case 'Pendiente': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'En revisión': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Resuelto': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    }
}
