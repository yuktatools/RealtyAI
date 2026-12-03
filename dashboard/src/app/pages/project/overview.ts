import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EPICS, STORIES } from '../../data/ai';
import {
  DELIVERY_STEPS, ENABLERS, GUARDRAILS, JOURNEY, METRICS, MILESTONES, OUT_OF_SCOPE, PHASES,
  REALTOR_STAGES, SOURCES_INVENTORY,
} from '../../data/project';
import { currentPhase, daysUntil, formatToday, relative, workdaysUntil } from '../../shared/dates';
import { Icon } from '../../shared/icon';
import { Timeline } from './timeline';

@Component({
  selector: 'app-overview',
  imports: [RouterLink, Icon, Timeline],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './overview.html',
  styleUrl: './project.scss',
})
export class Overview {
  protected readonly todayLabel = formatToday();
  protected readonly phase = currentPhase();
  protected readonly milestones = MILESTONES;
  protected readonly keyDates = ['M2', 'M5', 'M6', 'M7'].map((no) => MILESTONES.find((m) => m.no === no)!);
  protected readonly phases = PHASES;
  protected readonly metrics = METRICS;
  protected readonly epics = EPICS.map((e) => ({ ...e, stories: STORIES.filter((s) => s.epic === e.id) }));
  protected readonly enablers = ENABLERS;
  protected readonly outOfScope = OUT_OF_SCOPE;
  protected readonly guardrails = GUARDRAILS;
  protected readonly journey = JOURNEY;
  protected readonly realtor = REALTOR_STAGES;
  protected readonly steps = DELIVERY_STEPS;
  protected readonly sources = SOURCES_INVENTORY;
  protected readonly sourceFilter = signal('All');
  protected readonly selectedStep = signal(4);

  protected readonly daysUntil = daysUntil;
  protected readonly workdaysUntil = workdaysUntil;
  protected readonly relative = relative;

  protected readonly toc = [
    ['today', 'Today'], ['metrics', 'Success metrics'], ['scope', 'Scope'], ['guardrails', 'Guardrails'],
    ['users', 'Users'], ['journey', 'Renter journey'], ['workflow', 'Realtor workflow'], ['steps', 'Delivery steps'], ['sources', 'Sources'],
  ];
  protected go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected kindClass(kind: string) {
    return { 'AI step': 'ai', 'Agent decides': 'agent', 'Manual in MVP': 'manual', 'Rules, no AI': 'rules' }[kind] ?? '';
  }
  protected relClass(rel: string) {
    return rel === 'Core' ? 'info' : rel.startsWith('Conflicts') ? 'err' : rel === 'Not real estate' ? '' : 'ok';
  }
  protected readonly sourceFilters = ['All', 'Core', 'Conflicts with a guardrail', 'Tooling', 'Supporting', 'Not real estate'];
  protected sourceList() {
    const f = this.sourceFilter();
    return f === 'All' ? this.sources : this.sources.filter((s) => s.rel === f);
  }
}
