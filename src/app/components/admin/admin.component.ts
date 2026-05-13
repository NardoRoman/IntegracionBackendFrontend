import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
    // Variables principales que lee tu HTML
    incidents: any[] = [];
    filteredIncidents: any[] = [];
    currentFilter: string = 'Todos';
    loading: boolean = true;

    // Variables para el Modal
    isModalOpen: boolean = false;
    selectedIncident: any = null;

    ngOnInit() {
        // Simulamos que al cargar el componente, pedimos los datos al backend
        this.loadMockData();
    }

    loadMockData() {
        this.loading = true;

        // Un pequeño retraso para ver el spinner de carga
        setTimeout(() => {
            // 👇 Estos son tus incidentes falsos (simulando tu base de datos MongoDB)
            this.incidents = [
                {
                    _id: '1',
                    titulo: 'Proyector dañado en Aula 102',
                    descripcion: 'El proyector no enciende, el foco parece estar fundido y parpadea en rojo.',
                    categoria: 'Mantenimiento',
                    ubicacion: 'Edificio A - Aula 102',
                    fecha: new Date(),
                    estado: 'Pendiente',
                    imageUrl: 'https://www.burgosat.es/wp-content/uploads/2018/04/Cuanto-dura-la-lampara-de-un-proyector.jpg',
                    usuario: { nombre: 'María López', email: 'maria@uni.edu' }
                },
                {
                    _id: '2',
                    titulo: 'Fuga de agua en baños',
                    descripcion: 'Hay una fuga considerable en el lavabo principal del baño de hombres en planta baja.',
                    categoria: 'Infraestructura',
                    ubicacion: 'Edificio B - Planta Baja',
                    fecha: new Date(Date.now() - 86400000), // Fecha de ayer
                    estado: 'En revisión',
                    imageUrl: 'https://previews.123rf.com/images/cunaplus/cunaplus1809/cunaplus180900468/108435295-leakage-of-water-from-a-toilet-due-to-blockage-of-the-pipe.jpg',
                    usuario: { nombre: 'Carlos Ruiz', email: 'carlos@uni.edu' }
                },
                {
                    _id: '3',
                    titulo: 'Fallo de conexión a la red Wi-Fi',
                    descripcion: 'La red "Alumnos" se desconecta cada 5 minutos en el área de lectura.',
                    categoria: 'Redes',
                    ubicacion: 'Biblioteca Central',
                    fecha: new Date(Date.now() - 172800000), // Fecha de antier
                    estado: 'Resuelto',
                    imageUrl: 'https://tvpacifico.mx/admin/images/noticias/189492-80947.jpg',
                    usuario: { nombre: 'Ana Gómez', email: 'ana@uni.edu' }
                }
            ];

            // Aplicamos el filtro inicial para mostrar todos
            this.applyFilter('Todos');
            this.loading = false;
        }, 1200);
    }

    // 👇 Lógica para las pestañas
    applyFilter(filter: string) {
        this.currentFilter = filter;
        if (filter === 'Todos') {
            this.filteredIncidents = [...this.incidents];
        } else {
            this.filteredIncidents = this.incidents.filter(i => i.estado === filter);
        }
    }

    // 👇 Lógica de colores para las etiquetas
    getStatusClass(estado: string): string {
        switch (estado) {
            case 'Pendiente': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'En revisión': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Resuelto': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    }

    // 👇 Lógica del Modal
    openModal(incident: any) {
        this.selectedIncident = incident;
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
        // Un pequeño retraso para limpiar la variable para que la animación fluya
        setTimeout(() => this.selectedIncident = null, 200);
    }

    // 👇 Simulación de acciones de Administrador
    updateStatus(id: string, newStatus: string) {
        // Buscamos el incidente en nuestro arreglo falso
        const index = this.incidents.findIndex(i => i._id === id);
        if (index !== -1) {
            // Actualizamos el estado
            this.incidents[index].estado = newStatus;

            // Volvemos a aplicar el filtro actual para que la tarjeta se mueva a la pestaña correcta
            this.applyFilter(this.currentFilter);

            // Actualizamos también el incidente seleccionado en el modal para que cambien los botones al instante
            if (this.selectedIncident && this.selectedIncident._id === id) {
                this.selectedIncident.estado = newStatus;
            }
        }
    }

    deleteIncident(id: string) {
        // Filtramos el arreglo para quitar el incidente borrado
        this.incidents = this.incidents.filter(i => i._id !== id);
        // Volvemos a aplicar el filtro
        this.applyFilter(this.currentFilter);
        // Cerramos el modal
        this.closeModal();
    }
}