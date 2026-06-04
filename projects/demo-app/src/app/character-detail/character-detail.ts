import { Component, input, ChangeDetectionStrategy } from '@angular/core';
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

  /** Obtiene la longitud de un campo array del registro */
  getArrayLength(record: Character | Episode | Location | null, field: string): number {
    if (!record) return 0;
    const val = (record as unknown as Record<string, unknown>)[field];
    return Array.isArray(val) ? val.length : 0;
  }
}
