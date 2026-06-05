import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';

interface Star {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
}

@Component({
  selector: 'star-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas class="fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></canvas>`
})
export class StarFieldComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private stars: Star[] = [];
  private rafId = 0;
  private readonly COUNT = 160;
  private readonly MAX_DEPTH = 300;
  private readonly WARP_SPEED = 12;

  ngAfterViewInit(): void {
    const el = this.canvas.nativeElement;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;
    this.resize();
    this.initStars();
    this.tick();
    window.addEventListener('resize', this.resize);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
  }

  private resize = (): void => {
    const el = this.canvas.nativeElement;
    el.width = window.innerWidth;
    el.height = window.innerHeight;
  };

  private initStars(): void {
    this.stars = Array.from({ length: this.COUNT }, () => ({
      x: (Math.random() - 0.5) * this.canvas.nativeElement.width * 2,
      y: (Math.random() - 0.5) * this.canvas.nativeElement.height * 2,
      z: Math.random() * this.MAX_DEPTH + 1,
      px: 0,
      py: 0,
    }));
  }

  private tick = (): void => {
    const { ctx } = this;
    const w = this.canvas.nativeElement.width;
    const h = this.canvas.nativeElement.height;

    ctx.fillStyle = 'rgba(10, 10, 26, 0.12)';
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    for (const star of this.stars) {
      star.z -= this.WARP_SPEED;
      if (star.z <= 0) {
        star.x = (Math.random() - 0.5) * w * 2;
        star.y = (Math.random() - 0.5) * h * 2;
        star.z = this.MAX_DEPTH;
        star.px = 0;
        star.py = 0;
        continue;
      }

      const k = this.MAX_DEPTH / star.z;
      const sx = star.x * k + cx;
      const sy = star.y * k + cy;

      if (star.px !== 0 || star.py !== 0) {
        const alpha = Math.min(1, (this.MAX_DEPTH - star.z) / this.MAX_DEPTH * 2);
        const size = Math.max(0.5, (1 - star.z / this.MAX_DEPTH) * 3);
        ctx.beginPath();
        ctx.moveTo(star.px, star.py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(105, 240, 174, ${alpha * 0.5})`;
        ctx.lineWidth = size;
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(105, 240, 174, ${Math.min(1, (1 - star.z / this.MAX_DEPTH) * 1.5)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0.5, (1 - star.z / this.MAX_DEPTH) * 2), 0, Math.PI * 2);
      ctx.fill();

      star.px = sx;
      star.py = sy;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };
}
