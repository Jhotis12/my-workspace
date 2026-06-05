import { Component, input, output, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  templateUrl: './ui-button.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiButtonComponent {

  /** Texto visible del botón */
  label = input.required<string>();

  /** Estilo visual: primary (verde portal), secondary (azul Rick), danger (rosa neón) */
  variant = input<'primary' | 'secondary' | 'danger'>('primary');

  /** Tamaño del botón */
  size = input<'sm' | 'md' | 'lg'>('md');

  /** Bloquea la interacción */
  disabled = input<boolean>(false);

  /** Muestra spinner y bloquea el click */
  loading = input<boolean>(false);

  /** Emite cuando se hace clic, solo si no está disabled ni loading */
  clicked = output<void>();

  /** Clases de Tailwind calculadas según variant y size */
  buttonClass = computed(() => {
    const base = 'inline-flex items-center justify-center font-medium rounded transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-[#45f884] hover:bg-[#52ff99] active:bg-[#3adf73] text-[#0a0a1a] font-bold shadow-[0_0_12px_rgba(69,248,132,0.5)] hover:shadow-[0_0_20px_rgba(69,248,132,0.8)] transition-all duration-150',
      secondary: 'bg-[#7dd3fc] hover:bg-[#93ddff] active:bg-[#6bc5f0] text-[#0a0a1a] font-bold shadow-[0_0_6px_rgba(125,211,252,0.3)] hover:shadow-[0_0_12px_rgba(125,211,252,0.5)] transition-all duration-150',
      danger: 'bg-[#f72585] hover:bg-[#ff3995] active:bg-[#d41f72] text-white font-bold shadow-[0_0_8px_rgba(247,37,133,0.4)] hover:shadow-[0_0_16px_rgba(247,37,133,0.7)] transition-all duration-150'
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    };

    return `${base} ${variants[this.variant()]} ${sizes[this.size()]}`;
  });

  /** Maneja el clic y solo emite si el botón está habilitado */
  protected handleClick(): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit();
    }
  }
}