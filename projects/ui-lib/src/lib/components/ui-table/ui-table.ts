import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';

export interface TableColumn {
  key: string;
  header: string;
}

export interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}

@Component({
  selector: 'ui-table',
  standalone: true,
  templateUrl: './ui-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiTableComponent<T> {

  /** Configuración de las columnas a renderizar */
  columns = input.required<TableColumn[]>();

  /** Datos genéricos a renderizar en las filas */
  rows = input.required<T[]>();

  /** Muestra skeleton rows mientras carga */
  loading = input<boolean>(false);

  /** Mensaje cuando no hay datos */
  emptyMessage = input<string>('No hay datos.');

  /** Mensaje de error, si existe */
  errorMessage = input<string | null>(null);

  /** Emite la acción del usuario (view/delete) junto con la fila correspondiente */
  actionTriggered = output<TableAction<T>>();

  /** Track by unique id para optimizar el renderizado de listas */
  trackById(index: number, row: T): unknown {
    return (row as unknown as Record<string, unknown>)['id'] ?? index;
  }

  /** Genera un array para iterar y dibujar los skeletons de carga */
  protected getSkeletonRows(): number[] { return Array(5).fill(0); }

  /** Obtiene el valor de una celda como string para mostrarlo en la tabla */
  protected getCellValue(row: T, key: string): string {
    const value = (row as unknown as Record<string, unknown>)[key];
    return value != null ? String(value) : '';
  }
}