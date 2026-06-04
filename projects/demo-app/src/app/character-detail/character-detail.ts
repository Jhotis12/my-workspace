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
  record = input<Character | Episode | Location | null>(null);
  resourceType = input<ResourceType>('character');

  getString(record: Character | Episode | Location | null, field: string): string {
    if (!record) return '';
    const val = (record as unknown as Record<string, unknown>)[field];
    return val != null ? String(val) : '';
  }

  getImageUrl(record: Character | Episode | Location | null, field: string): string | null {
    if (!record) return null;
    const val = (record as unknown as Record<string, unknown>)[field];
    return typeof val === 'string' && val ? val : null;
  }

  getArrayLength(record: Character | Episode | Location | null, field: string): number {
    if (!record) return 0;
    const val = (record as unknown as Record<string, unknown>)[field];
    return Array.isArray(val) ? val.length : 0;
  }
}
