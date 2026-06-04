import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character, Episode, Location } from '../models/rick-and-morty';
import { ResourceType } from '../services/api';
import { UiCardComponent } from '@jhotis12/ui-lib';

@Component({
  selector: 'character-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, UiCardComponent],
  templateUrl: './character-detail.html'
})
export class CharacterDetailComponent {

  /** Registro seleccionado para mostrar en el panel de detalle */
  record = input<Character | Episode | Location | null>(null);

  /** Tipo de recurso activo para determinar qué campos renderizar */
  resourceType = input<ResourceType>('character');

  /** Subtítulo generado dinámicamente según el tipo de recurso */
  subtitle = computed(() => {
    const record = this.record();
    const type = this.resourceType();
    if (!record) return '';
    if (type === 'character') {
      const status = this.getString(record, 'status');
      const species = this.getString(record, 'species');
      return status && species ? `${status} · ${species}` : status || species || '';
    }
    if (type === 'episode') {
      return this.getString(record, 'episode');
    }
    if (type === 'location') {
      return this.getString(record, 'type') || 'Ubicación';
    }
    return '';
  });

  /** Obtiene el valor de un campo del registro como string */
  getString(record: Character | Episode | Location | null, field: string): string {
    if (!record) return '';
    const val = (record as unknown as Record<string, unknown>)[field];
    return val != null ? String(val) : '';
  }

  /** Obtiene la URL de una imagen del registro, o null si no es válida */
  getImageUrl(record: Character | Episode | Location | null, field: string): string | null {
    if (!record) return null;
    const val = (record as unknown as Record<string, unknown>)[field];
    return typeof val === 'string' && val ? val : null;
  }

  /** Formatea una fecha ISO a formato legible en español */
  formatDate(record: Character | Episode | Location | null, field: string): string {
    if (!record) return '';
    const val = (record as unknown as Record<string, unknown>)[field];
    if (!val) return '';
    const d = new Date(String(val));
    if (isNaN(d.getTime())) return String(val);
    return d.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /** Obtiene la longitud de un campo array del registro */
  getArrayLength(record: Character | Episode | Location | null, field: string): number {
    if (!record) return 0;
    const val = (record as unknown as Record<string, unknown>)[field];
    return Array.isArray(val) ? val.length : 0;
  }
}
