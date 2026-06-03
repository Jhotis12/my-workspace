import { Component, input, output, model, ChangeDetectionStrategy } from '@angular/core';

// Interfaz exportada para tipar estrictamente las opciones del select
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
  options = input.required<SelectOption[]>();
  label = input<string>('');
  placeholder = input<string>('Seleccione...');
  disabled = input<boolean>(false);

  // model() es una de las grandes novedades de Angular 17.2+
  // Crea un enlace bidireccional (Two-Way Data Binding). 
  // Permite que el padre lea y modifique este valor directamente usando [(value)]="miVariable"
  value = model<string | null>(null);
  
  // Output adicional por si el padre quiere recibir el objeto completo y no solo el valor string
  selectionChange = output<SelectOption>();

  // Se ejecuta cuando el usuario selecciona una opción en el HTML
  onSelectChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    
    // Actualiza la Signal del modelo con el nuevo valor
    this.value.set(selectElement.value);
    
    // Busca la opción completa en el array original para emitirla
    const foundOption = this.options().find(opt => opt.value === selectElement.value);
    if (foundOption) {
      this.selectionChange.emit(foundOption);
    }
  }
}