import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, ResourceType, StatusFilter } from './services/api';
import { Character, Episode, Location, RecordUnion } from './models/rick-and-morty';
import { UiSelectComponent, UiTableComponent, SelectOption, TableColumn, TableAction } from '@jhotis12/ui-lib';
import { CharacterDetailComponent } from './character-detail/character-detail';
import { StarFieldComponent } from './star-field/star-field';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, CharacterDetailComponent, UiSelectComponent, UiTableComponent, StarFieldComponent],
  templateUrl: './app.html'
})
export class AppComponent {
  apiService = inject(ApiService);

  /** Registro seleccionado para mostrar en el panel de detalle */
  selectedRecord = signal<Character | Episode | Location | null>(null);

  /** Objetivo de eliminación pendiente de confirmación */
  deleteConfirmTarget = signal<TableAction<RecordUnion> | null>(null);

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

  tableColumns = computed<TableColumn[]>(() => {
    const columnMap: Record<ResourceType, TableColumn[]> = {
      character: [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Nombre' },
        { key: 'status', header: 'Estado' },
        { key: 'species', header: 'Especie' }
      ],
      episode: [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Nombre' },
        { key: 'episode', header: 'Episodio' },
        { key: 'air_date', header: 'Fecha de emisión' }
      ],
      location: [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Nombre' },
        { key: 'type', header: 'Tipo' },
        { key: 'dimension', header: 'Dimensión' }
      ]
    };
    return columnMap[this.apiService.activeResource()];
  });

  /** Maneja el cambio de recurso en el select superior */
  onResourceChange(option: SelectOption): void {
    this.selectedRecord.set(null);
    this.apiService.setResource(option.value as ResourceType);
  }

  /** Maneja el cambio de filtro de estado */
  onStatusChange(option: SelectOption): void {
    this.apiService.setStatusFilter(option.value as StatusFilter);
  }

  /** Maneja las acciones emitidas por la tabla (ver detalle / eliminar) */
  onTableAction(event: TableAction<RecordUnion>): void {
    if (event.action === 'view') {
      this.selectedRecord.set(event.row);
    } else if (event.action === 'delete') {
      this.deleteConfirmTarget.set(event);
    }
  }

  /** Confirma la eliminación tras el modal */
  confirmDelete(target: TableAction<RecordUnion>): void {
    this.deleteConfirmTarget.set(null);
    const row = target.row as unknown as Record<string, unknown>;
    const id = row['id'] ?? '';
    alert(`Registro #${id} eliminado (simulado)`);
  }

  /** Obtiene el nombre del registro para mostrar en el modal */
  getRowName(target: TableAction<RecordUnion>): string {
    const row = target.row as unknown as Record<string, unknown>;
    return 'name' in row ? String(row['name'] ?? '') : '';
  }

  /** Cierra el panel de detalle */
  closeModal(): void {
    this.selectedRecord.set(null);
  }
}

export { AppComponent as App };