import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BREAK, MILESTONES, PHASES, PROJECT_END, PROJECT_START } from '../../data/project';
import { parse, today } from '../../shared/dates';

const START = parse(PROJECT_START).getTime();
const SPAN = parse(PROJECT_END).getTime() - START;
const pct = (iso: string | Date) => (((typeof iso === 'string' ? parse(iso) : iso).getTime() - START) / SPAN) * 100;

/** Gantt-style schedule: phases, the holiday break, milestones and today. Scrolls sideways on phones. */
@Component({
  selector: 'app-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tl-scroll">
      <div class="tl">
        <div class="tl-months">
          @for (m of months; track m.label) {
            <span [style.left.%]="m.at">{{ m.label }}</span>
          }
        </div>
        <div class="tl-rows">
          <div class="tl-break" [style.left]="overlay(breakAt)" [style.width]="span(breakW)"><span>Holiday break</span></div>
          @if (todayAt >= 0 && todayAt <= 100) {
            <div class="tl-today" [style.left]="overlay(todayAt)"><span>Today</span></div>
          }
          @for (p of phases; track p.code) {
            <div class="tl-row">
              <div class="tl-label"><strong>{{ p.name }}</strong><span>{{ p.title }}</span></div>
              <div class="tl-track">
                <div class="tl-bar" [class.cur]="current() === p.code" [style.left.%]="at(p.start)" [style.width.%]="width(p.start, p.end)">{{ p.code }}</div>
              </div>
            </div>
          }
          <div class="tl-row">
            <div class="tl-label"><strong>Milestones</strong><span>7 dated</span></div>
            <div class="tl-track">
              @for (m of milestones; track m.no; let i = $index) {
                <div class="tl-ms" [class.crit]="m.critical" [style.left.%]="at(m.iso)" [attr.title]="m.name + ' · ' + m.date">{{ i + 1 }}</div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .tl-scroll { overflow-x: auto; }
    .tl { min-width: 760px; padding: 6px 0; }
    .tl-months { position: relative; height: 18px; margin-left: 150px; font-size: 11px; color: var(--muted); }
    .tl-months span { position: absolute; transform: translateX(-2px); border-left: 1px solid var(--border); padding-left: 4px; }
    .tl-rows { position: relative; }
    .tl-row { display: flex; align-items: center; min-height: 34px; border-top: 1px solid var(--border); }
    .tl-label { width: 150px; flex-shrink: 0; display: flex; flex-direction: column; font-size: 12px; line-height: 1.2; padding-right: 8px; }
    .tl-label span { color: var(--muted); font-size: 11px; }
    .tl-track { position: relative; flex: 1; height: 26px; }
    .tl-bar { position: absolute; top: 4px; height: 18px; background: #cfe0f6; border: 1px solid #a9c6ee; border-radius: 4px;
      font-size: 10.5px; font-family: var(--mono); color: var(--blue-text); padding: 0 4px; line-height: 16px; min-width: 22px; overflow: hidden; }
    .tl-bar.cur { background: var(--blue); border-color: var(--blue); color: #fff; }
    .tl-ms { position: absolute; top: 3px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; background: var(--navy);
      color: #fff; font-size: 10.5px; display: flex; align-items: center; justify-content: center; font-family: var(--mono); }
    .tl-ms.crit { background: var(--amber); }
    .tl-break { position: absolute; top: 0; bottom: 0;
      background: repeating-linear-gradient(-45deg, transparent 0 5px, rgba(148, 163, 184, 0.18) 5px 7px); z-index: 0; pointer-events: none; }
    .tl-break span { position: absolute; bottom: 2px; left: 4px; font-size: 10px; color: var(--muted); }
    .tl-today { position: absolute; top: 0; bottom: 0; border-left: 2px solid #2563eb; z-index: 2; pointer-events: none; }
    .tl-today span { position: absolute; top: -16px; left: -16px; font-size: 10px; color: #2563eb; background: var(--surface); padding: 0 3px; }
  `,
})
export class Timeline {
  readonly current = input<string | null>(null);
  protected readonly phases = PHASES;
  protected readonly milestones = MILESTONES;
  protected readonly months = [
    { label: 'Dec 2026', at: pct('2026-12-01') }, { label: 'Jan 2027', at: pct('2027-01-01') },
    { label: 'Feb 2027', at: pct('2027-02-01') }, { label: 'Mar 2027', at: pct('2027-03-01') },
  ];
  protected readonly breakAt = pct(BREAK.start);
  protected readonly breakW = pct('2027-01-02') - pct(BREAK.start);
  protected readonly todayAt = pct(today());
  /** Overlay lines span the label column too, so map track % onto the area right of the 150px labels. */
  protected overlay(p: number) {
    return `calc(150px + (100% - 150px) * ${p / 100})`;
  }
  protected span(p: number) {
    return `calc((100% - 150px) * ${p / 100})`;
  }
  protected at(iso: string) {
    return pct(iso);
  }
  protected width(a: string, b: string) {
    return Math.max(1.2, pct(b) - pct(a) + 1);
  }
}
