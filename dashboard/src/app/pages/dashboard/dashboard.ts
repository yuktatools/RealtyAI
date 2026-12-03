import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEADS } from '../../data/leads';
import { propertyName } from '../../data/properties';
import {
  ACTIVITY, DECISIONS, Decision, FIRST_RESPONSE, GO_NO_GO, LEADS_PER_DAY, PIPELINE, SCREENING_RATE,
  SOURCES, TOURS, WORKFLOW,
} from '../../data/workspace';
import { Icon } from '../../shared/icon';
import { Spark, StageBadge } from '../../shared/ui';

type DecisionFilter = 'all' | Decision['kind'];

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, Icon, StageBadge, Spark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  protected readonly scope = signal<'me' | 'team'>('me');
  protected readonly filter = signal<DecisionFilter>('all');
  protected readonly showAll = signal(false);
  protected readonly activityTab = signal<'all' | 'agents' | 'system' | 'blocked'>('all');
  protected readonly activityMore = signal(false);
  protected readonly trendScope = signal<'pilot' | 'uat'>('pilot');

  protected readonly filters: { key: DecisionFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'review', label: 'Ready for review' },
    { key: 'selftour', label: 'Self-tour requests' },
    { key: 'draft', label: 'Landlord drafts' },
    { key: 'queue', label: 'Review queue' },
    { key: 'alert', label: 'Alerts' },
  ];

  protected count(kind: DecisionFilter) {
    return kind === 'all' ? DECISIONS.length : DECISIONS.filter((d) => d.kind === kind).length;
  }

  protected readonly decisions = computed(() => {
    const f = this.filter();
    const list = f === 'all' ? DECISIONS : DECISIONS.filter((d) => d.kind === f);
    return this.showAll() ? list : list.slice(0, 6);
  });

  protected readonly newest = LEADS.filter((l) => l.agent === 'Maya Okafor' && l.stage !== 'Closed' && l.stage !== 'Opted out').slice(0, 6);
  protected readonly propertyName = propertyName;

  protected readonly todayTours = TOURS.filter((t) => t.day === 3 && t.agent === 'Maya Okafor');
  protected readonly upcomingTours = TOURS.filter((t) => t.day === 4 && t.kind === 'agent' && t.agent === 'Maya Okafor');

  protected readonly activity = computed(() => {
    const tab = this.activityTab();
    let list = ACTIVITY;
    if (tab === 'agents') list = ACTIVITY.filter((a) => a.actor !== 'System');
    if (tab === 'system') list = ACTIVITY.filter((a) => a.actor === 'System' && a.icon !== 'ban');
    if (tab === 'blocked') list = ACTIVITY.filter((a) => a.icon === 'ban');
    return this.activityMore() ? list : list.slice(0, 8);
  });

  protected readonly workflow = WORKFLOW;
  protected readonly pipeline = PIPELINE;
  protected readonly pipelineMax = Math.max(...PIPELINE.map((p) => p.n));
  protected readonly sources = SOURCES;
  protected readonly sourceMax = Math.max(...SOURCES.map((s) => s.n));
  protected readonly perDay = LEADS_PER_DAY;
  protected readonly goNoGo = GO_NO_GO;

  /** Line chart geometry: 4 points over a 400×140 box. */
  protected line(values: number[], max: number, area = false) {
    const w = 400, h = 120, top = 10;
    const pts = values.map((v, i) => [30 + (i * (w - 50)) / (values.length - 1), top + h - (v / max) * h]);
    const d = pts.map((p) => p.join(',')).join(' ');
    if (!area) return d;
    return `${pts[0][0]},${top + h} ${d} ${pts[pts.length - 1][0]},${top + h}`;
  }
  protected y(v: number, max: number) {
    return 10 + 120 - (v / max) * 120;
  }
  protected x(i: number, n: number) {
    return 30 + (i * 350) / (n - 1);
  }
  protected readonly firstResponse = FIRST_RESPONSE;
  protected readonly screening = SCREENING_RATE;
  protected readonly days = ['Mar 1', 'Mar 2', 'Mar 3', 'Mar 4'];
}
