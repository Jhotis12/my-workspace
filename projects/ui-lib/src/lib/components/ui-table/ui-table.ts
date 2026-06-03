import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';

export interface TableColumn {
  key: string;
  header: string;
}

@Component({
  selector: 'ui-table',
  standalone: true,
  templateUrl: './ui-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
// USO DE TIPOS GENÉRICOS (<T>): 
// Esto hace que la tabla sea "agnóstica" al negocio. La tabla no sabe si va a 
// renderizar Personajes de Rick and Morty o Usuarios de un banco. 
// Solo sabe que recibe un array de objetos "T".
export class UiTableComponent<T extends Record<string, any>> {
  
  columns = input.required<TableColumn[]>(); // Configuración de las columnas
  rows = input.required<T[]>();              // Los datos a renderizar
  loading = input<boolean>(false);
  emptyMessage = input<string>('No hay datos.');
  errorMessage = input<string | null>(null);

  // Emite un evento compuesto indicando qué acción se clickeó y sobre qué fila exacta
  actionTriggered = output<{ action: 'view' | 'delete'; row: T }>();

  // Genera un array falso de 5 elementos para poder iterar y dibujar los "Skeletons" de carga
  getSkeletonRows() { return Array(5).fill(0); }
}