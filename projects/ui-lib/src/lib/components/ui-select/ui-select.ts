import { Component, input, output, model, signal, ChangeDetectionStrategy } from '@angular/core';

export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  templateUrl: './ui-select.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiSelectComponent {

  /** ID único para asociar label con select */
  protected selectId = `ui-select-${crypto.randomUUID().slice(0, 8)}`;

  /** Lista de opciones disponibles */
  options = input.required<SelectOption[]>();

  /** Etiqueta visible sobre el select */
  label = input<string>('');

  /** Texto placeholder cuando no hay selección */
  placeholder = input<string>('Seleccione...');

  /** Estado de carga (deshabilita el control) */
  loading = input<boolean>(false);

  /** Bloquea la interacción con el select */
  disabled = input<boolean>(false);

  /** Valor seleccionado con two-way binding */
  value = model<string | null>(null);

  /** Emite el objeto completo de la opción seleccionada */
  selectionChange = output<SelectOption>();

  /** Indica si el select tiene el foco, para estilos visuales */
  isFocused = signal(false);

  /** Marca el foco al entrar en el select */
  protected onFocus(): void {
    this.isFocused.set(true);
  }

  /** Marca la pérdida de foco al salir del select */
  protected onBlur(): void {
    this.isFocused.set(false);
  }

  /** Maneja el cambio de selección y emite el valor y la opción completa */
  protected onSelectChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.value.set(selectElement.value);

    const foundOption = this.options().find(opt => opt.value === selectElement.value);
    if (foundOption) {
      this.selectionChange.emit(foundOption);
    }
  }
}