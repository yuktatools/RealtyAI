import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STORIES } from '../../data/ai';
import { DEPENDENCIES, ENABLERS, MILESTONES, PHASES, SPRINT0, TEAM } from '../../data/project';
import { currentPhase, daysUntil, formatToday, relative, workdaysUntil } from '../../shared/dates';
import { Icon } from '../../shared/icon';
import { Timeline } from './timeline';

const KEY = 'estateflow.plan.ticks';

/** Ticks are kept in this browser only and never change the source status. */
function loadTicks(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

@Component({
  selector: 'app-plan',
  imports: [RouterLink, Icon, Timeline],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './plan.html',
  styleUrl: './project.scss',
})
export class Plan {
  protected readonly todayLabel = formatToday();
  protected readonly phase = currentPhase();
  protected readonly phases = PHASES;
  protected readonly milestones = MILESTONES;
  protected readonly enablers = ENABLERS;
  protected readonly sprint0 = SPRINT0;
  protected readonly team = TEAM;
  protected readonly relative = relative;
  protected readonly daysUntil = daysUntil;
  protected readonly workdaysUntil = workdaysUntil;

  protected readonly ticks = signal<Record<string, boolean>>(loadTicks());
  protected readonly s0Filter = signal<'all' | 'open' | 'done'>('all');
  protected readonly depFilter = signal<'all' | 'critical' | 'slip'>('all');
  protected readonly teamTab = signal<'team' | 'ceremonies' | 'dod'>('team');

  protected readonly doneCount = computed(() => SPRINT0.filter((s) => this.ticks()[s.id]).length);
  protected readonly s0List = computed(() => {
    const f = this.s0Filter();
    return SPRINT0.filter((s) => f === 'all' || (f === 'done' ? this.ticks()[s.id] : !this.ticks()[s.id]));
  });
  protected readonly msReached = computed(() => MILESTONES.filter((m) => this.ticks()[m.no]).length);

  protected toggle(id: string) {
    this.ticks.update((t) => ({ ...t, [id]: !t[id] }));
    try {
      localStorage.setItem(KEY, JSON.stringify(this.ticks()));
    } catch {
      /* storage unavailable: ticks last for this visit only */
    }
  }
  protected reset() {
    this.ticks.set({});
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }

  protected readonly sprintGroups = ['S1', 'S2', 'S3', 'S4'].map((sp) => {
    const p = PHASES.find((x) => x.code === sp)!;
    return { code: sp, label: `${p.name}: ${p.title}`, dates: p.dates, stories: STORIES.filter((s) => s.sprint === sp) };
  });
  protected dep(id: string) {
    return DEPENDENCIES[id];
  }
  protected showDep(id: string) {
    const f = this.depFilter();
    const note = DEPENDENCIES[id]?.note ?? '';
    if (f === 'critical') return note.includes('Critical');
    if (f === 'slip') return note.includes('slip') || note.includes('Slips');
    return true;
  }

  protected readonly ceremonies = [
    ['Sprint planning', 'Start of each 2-week sprint'],
    ['Daily stand-up', '15 min, every working day'],
    ['Sprint demo', 'End of each sprint, with the lead agent SME'],
    ['Retrospective', 'End of each sprint'],
    ['Compliance check-in', 'Before Sprint 2 and before go-live'],
  ];
  protected readonly dod = [
    'Acceptance criteria met and demoed',
    'Evaluation set run at target and recorded',
    'Guardrail tests pass at 100%',
    'Feature flag in place, with a "when off" path to the review queue',
  ];
}
