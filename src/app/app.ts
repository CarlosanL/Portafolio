import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import {
  AGENTES,
  CAPACIDADES_IA,
  CASO_IA,
  DESTACADOS,
  MEJORAS_IA,
  MENU,
  ODOO,
  REDES,
  TECNOLOGIAS,
  TRAYECTORIA,
  USOS_IA,
} from './contenido';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly menu = MENU;
  protected readonly destacados = DESTACADOS;
  protected readonly odoo = ODOO;
  protected readonly capacidadesIa = CAPACIDADES_IA;
  protected readonly usosIa = USOS_IA;
  protected readonly casoIa = CASO_IA;
  protected readonly agentes = AGENTES;
  protected readonly mejorasIa = MEJORAS_IA;
  protected readonly tecnologias = TECNOLOGIAS;
  protected readonly trayectoria = TRAYECTORIA;
  protected readonly redes = REDES;

  /** Demo ilustrativa: datos fijos, no llama a ningún modelo. */
  protected readonly convertido = signal(false);
  protected readonly paso = signal(0);

  /** Sección visible, para marcarla en el menú. */
  protected readonly activa = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observador = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) this.activa.set((e.target as HTMLElement).dataset['menu'] ?? '');
          }
        },
        { rootMargin: '-35% 0px -60% 0px' },
      );
      document.querySelectorAll('section[data-menu]').forEach((s) => observador.observe(s));
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }
}
