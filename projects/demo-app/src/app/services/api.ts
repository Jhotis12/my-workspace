import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type ResourceType = 'character' | 'episode' | 'location';
export type StatusFilter = 'Alive' | 'Dead' | 'unknown' | '';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://rickandmortyapi.com/api';

  // --- GESTIÓN DE ESTADO CON SIGNALS (Requisito estricto de la prueba) ---
  activeResource = signal<ResourceType>('character');
  activeStatus = signal<StatusFilter>('');
  
  records = signal<any[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  constructor() {
    // Al iniciar la app, cargamos los datos por defecto
    this.fetchData();
  }

  // Métodos para cambiar el estado desde la UI
  setResource(resource: ResourceType): void {
    this.activeResource.set(resource);
    this.activeStatus.set(''); // Regla: resetear filtro al cambiar de recurso
    this.fetchData();
  }

  setStatusFilter(status: StatusFilter): void {
    this.activeStatus.set(status);
    this.fetchData();
  }

  // Lógica central para consumir la API de Rick and Morty
  private fetchData(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.records.set([]); 

    let url = `${this.baseUrl}/${this.activeResource()}`;
    
    // Si hay un filtro, lo añadimos como query param
    if (this.activeStatus() !== '') {
      url += `/?status=${this.activeStatus()}`;
    }

    this.http.get<any>(url).subscribe({
      next: (response) => {
        this.records.set(response.results || []);
        this.loading.set(false);
      },
      error: (err) => {
        if (err.status === 404) {
          this.records.set([]); // No hay resultados para ese filtro
        } else {
          this.errorMessage.set('Error de conexión con el multiverso.');
        }
        this.loading.set(false);
      }
    });
  }
}