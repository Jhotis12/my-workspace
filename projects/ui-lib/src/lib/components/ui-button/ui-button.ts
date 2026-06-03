import { Component, input, output, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true, // Arquitectura moderna: el componente es independiente, no necesita NgModules
  templateUrl: './ui-button.html',
  // OnPush: Estrategia de rendimiento. El componente solo se re-renderiza si cambian sus inputs o se dispara un evento interno.
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class UiButtonComponent {
  // --- SIGNALS API (Reemplaza a @Input y @Output) ---
  
  // input.required: Obliga al desarrollador a pasar esta propiedad (lanza error si no se envía)
  label = input.required<string>(); 
  
  // input con valor por defecto: Si no le pasan un 'variant', asume que es 'primary'
  variant = input<'primary' | 'secondary' | 'danger'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);

  // output: Emisor de eventos. Reemplaza pasar funciones por props. El padre lo escuchará con (clicked)="hacerAlgo()"
  clicked = output<void>();

  // computed: Una señal derivada. Es como el 'useMemo' de React. 
  // Solo recalcula esta cadena de texto si el valor de variant() o size() cambia.
  buttonClass = computed(() => {
    // Clases base compartidas por todos los botones
    const base = 'inline-flex items-center justify-center font-medium rounded transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
    
    // Diccionario de variantes visuales
    const variants = {
      primary: 'bg-green-600 hover:bg-green-700 text-white',
      secondary: 'bg-slate-700 hover:bg-slate-600 text-slate-100',
      danger: 'bg-red-600 hover:bg-red-700 text-white'
    };
    
    // Diccionario de tamaños
    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    };
    
    // Concatena y retorna la lista final de clases de Tailwind
    return `${base} ${variants[this.variant()]} ${sizes[this.size()]}`;
  });

  // Método que se ejecuta al hacer clic en el HTML
  handleClick(): void {
    // Previene la emisión del evento si el botón está deshabilitado o cargando
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit(); // "Grita" hacia afuera que fue clickeado
    }
  }
}