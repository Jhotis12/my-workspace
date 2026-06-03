import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, ResourceType, StatusFilter } from './services/api';

// ¡Aquí importamos los 4 componentes que construiste en tu librería!
import { UiButtonComponent, UiCardComponent, UiSelectComponent, UiTableComponent, SelectOption, TableColumn } from 'ui-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  // En el array 'imports' declaramos qué componentes vamos a usar en el HTML
  imports: [CommonModule, UiButtonComponent, UiCardComponent, UiSelectComponent, UiTableComponent],
  templateUrl: './app.html'
})
export class AppComponent {
  // Inyectamos el cerebro de la aplicación (equivalente a usar un Context)
  apiService = inject(ApiService);

  // Estado local para controlar el modal (equivalente a const [selected, setSelected] = useState(null))
  selectedRecord = signal<any | null>(null);

  // --- CONFIGURACIÓN DE LOS COMPONENTES ---
  
  resourceOptions: SelectOption[] = [
    { label: 'Personajes', value: 'character' },
    { label: 'Episodios', value: 'episode' },
    { label: 'Ubicaciones', value: 'location' }
  ];

  statusOptions: SelectOption[] = [
    { label: 'Todos', value: '' },
    { label: 'Vivo (Alive)', value: 'Alive' },
    { label: 'Muerto (Dead)', value: 'Dead' },
    { label: 'Desconocido', value: 'unknown' }
  ];

  tableColumns: TableColumn[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nombre' },
    { key: 'status', header: 'Estado' },
    { key: 'species', header: 'Especie/Tipo' }
  ];

  // --- MANEJADORES DE EVENTOS ---

  onResourceChange(option: SelectOption) {
    this.apiService.setResource(option.value as ResourceType);
  }

  onStatusChange(option: SelectOption) {
    this.apiService.setStatusFilter(option.value as StatusFilter);
  }

  onTableAction(event: { action: 'view' | 'delete'; row: any }) {
    if (event.action === 'view') {
      this.selectedRecord.set(event.row); // Abre el modal
    } else if (event.action === 'delete') {
      alert(`Acción simulada: Eliminando a ${event.row.name}`); // Simula el borrado
    }
  }

  closeModal() {
    this.selectedRecord.set(null); // Cierra el modal
  }
}

export { AppComponent as App };