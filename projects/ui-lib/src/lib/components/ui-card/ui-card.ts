import { Component, input, output, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  templateUrl: './ui-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiCardComponent {
  title = input.required<string>();
  // Permite que el subtítulo sea nulo si no se necesita
  subtitle = input<string | null>(null); 
  elevation = input<'flat' | 'raised' | 'outlined'>('raised');

  // Emite un evento si el usuario hace clic en el encabezado de la tarjeta
  headerClicked = output<void>();

  // Generación reactiva de estilos basada en el input de elevation
  cardClass = computed(() => {
    const base = 'rounded-lg overflow-hidden bg-slate-900 text-slate-100 border border-slate-800';
    const elevations = {
      flat: 'shadow-none border-transparent',
      raised: 'shadow-lg',
      outlined: 'border-green-500/30'
    };
    return `${base} ${elevations[this.elevation()]}`;
  });
}