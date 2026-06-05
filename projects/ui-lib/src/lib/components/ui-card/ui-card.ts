import { Component, input, output, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  templateUrl: './ui-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiCardComponent {

  /** Título de la card */
  title = input.required<string>();

  /** Subtítulo opcional bajo el título */
  subtitle = input<string | null>(null);

  /** Estilo visual del contenedor: flat, raised (con glow), outlined */
  elevation = input<'flat' | 'raised' | 'outlined'>('raised');

  /** Emite al hacer clic en el header de la card */
  headerClicked = output<void>();

  /** Clases de Tailwind calculadas según elevation */
  protected cardClass = computed(() => {
    const base = 'rounded-xl overflow-hidden text-slate-100 border';
    const elevations = {
      flat: 'shadow-none border-transparent',
      raised: 'shadow-[0_0_30px_rgba(69,248,132,0.3)] border-[#45f884]/35 bg-[#12082a] animate-pulse-glow',
      outlined: 'border-[#45f884]/45 bg-[#0d0d24]',
    };
    return `${base} ${elevations[this.elevation()]}`;
  });
}