import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NextKind, Stage } from '../data/models';
import { Icon } from './icon';

const STAGE_STYLE: Record<Stage, { cls: string; icon: string }> = {
  New: { cls: 'info', icon: 'sparkles' },
  Screening: { cls: '', icon: 'message' },
  'Ready for review': { cls: 'warn', icon: 'eye' },
  'Approved for tour': { cls: 'ok', icon: 'check' },
  'Tour booked': { cls: 'info', icon: 'calendar' },
  Toured: { cls: '', icon: 'flag' },
  Application: { cls: 'info', icon: 'file' },
  'Application complete': { cls: 'warn', icon: 'clipboard' },
  'Landlord review': { cls: '', icon: 'mail' },
  Closed: { cls: '', icon: 'lock' },
  'Declined by agent': { cls: 'err', icon: 'x' },
  'Opted out': { cls: 'err', icon: 'ban' },
};

/** Coloured pill for a lead stage. */
@Component({
  selector: 'app-stage',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="badge {{ s().cls }}"><app-icon [name]="s().icon" [size]="11" />{{ stage() }}</span>`,
})
export class StageBadge {
  readonly stage = input.required<Stage>();
  protected readonly s = computed(() => STAGE_STYLE[this.stage()]);
}

const NEXT_ICON: Record<NextKind, string> = { wait: 'clock', action: 'zap', review: 'eye', warn: 'warn', none: 'minus' };

/** "Next step" line with an icon that says who is waiting on whom. */
@Component({
  selector: 'app-next',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="next {{ kind() }}"><app-icon [name]="icon()" [size]="12" />{{ text() }}</span>`,
  styles: `
    .next { display: inline-flex; gap: 5px; align-items: center; font-size: 12.5px; color: var(--text); }
    .next.wait, .next.none { color: var(--muted); }
    .next.action app-icon { color: var(--blue-text); }
    .next.warn app-icon { color: var(--amber); }
  `,
})
export class NextStep {
  readonly text = input.required<string>();
  readonly kind = input<NextKind>('wait');
  protected readonly icon = computed(() => NEXT_ICON[this.kind()]);
}

/** Small sparkline for stat tiles. Values are scaled to the box. */
@Component({
  selector: 'app-spark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="spark" viewBox="0 0 200 34" preserveAspectRatio="none" aria-hidden="true">
      <polyline [attr.points]="points()" vector-effect="non-scaling-stroke" />
      <circle [attr.cx]="last().x" [attr.cy]="last().y" r="2.5" />
    </svg>
  `,
})
export class Spark {
  readonly values = input.required<number[]>();
  private readonly pts = computed(() => {
    const v = this.values();
    const min = Math.min(...v);
    const max = Math.max(...v);
    const span = max - min || 1;
    return v.map((n, i) => ({ x: 4 + (i * 192) / Math.max(1, v.length - 1), y: 4 + 26 - ((n - min) / span) * 26 }));
  });
  protected readonly points = computed(() => this.pts().map((p) => `${p.x},${p.y}`).join(' '));
  protected readonly last = computed(() => this.pts()[this.pts().length - 1]);
}
