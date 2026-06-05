import { Injectable, inject, signal, DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Character, Episode, Location, ApiResponse } from '../models/rick-and-morty';

export type ResourceType = 'character' | 'episode' | 'location';
export type StatusFilter = 'Alive' | 'Dead' | 'unknown' | '';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private fetchSubscription?: Subscription;
  private baseUrl = 'https://rickandmortyapi.com/api';

  /** Recurso activo seleccionado en el filtro */
  activeResource = signal<ResourceType>('character');

  /** Filtro de estado para el recurso activo */
  activeStatus = signal<StatusFilter>('');

  /** Registros obtenidos de la API */
  records = signal<(Character | Episode | Location)[]>([]);

  /** Indicador de carga */
  loading = signal<boolean>(false);

  /** Mensaje de error, si existe */
  errorMessage = signal<string | null>(null);

  constructor() {
    this.fetchData();
  }

  /** Cambia el recurso activo y reinicia el filtro de estado */
  setResource(resource: ResourceType): void {
    this.activeResource.set(resource);
    this.activeStatus.set('');
    this.fetchData();
  }

  /** Aplica un filtro por estado y recarga los datos */
  setStatusFilter(status: StatusFilter): void {
    this.activeStatus.set(status);
    this.fetchData();
  }

  /** Obtiene los datos del recurso activo desde la API, aplicando el filtro de estado si existe */
  private fetchData(): void {
    this.fetchSubscription?.unsubscribe();
    this.loading.set(true);
    this.errorMessage.set(null);
    this.records.set([]);

    let url = `${this.baseUrl}/${this.activeResource()}`;

    if (this.activeStatus() !== '') {
      url += `?status=${this.activeStatus()}`;
    }

    this.fetchSubscription = this.http.get<ApiResponse<Character | Episode | Location>>(url).subscribe({
      next: (response) => {
        this.records.set(response.results || []);
        this.loading.set(false);
      },
      error: (err) => {
        if (err.status === 404) {
          this.records.set([]);
        } else {
          this.errorMessage.set('Error de conexión con el multiverso.');
        }
        this.loading.set(false);
      }
    });

    this.destroyRef.onDestroy(() => this.fetchSubscription?.unsubscribe());
  }
}