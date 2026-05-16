import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IncidentService } from '../../services/incident.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
    incidents: any[] = [];
    loading = true;

    constructor(
        private incidentService: IncidentService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.loadIncidents();
    }

    loadIncidents() {
        this.loading = true;
        this.incidentService.getMyIncidents().subscribe({
            next: (data) => {
                this.incidents = data;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Error cargando incidentes', err);
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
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
