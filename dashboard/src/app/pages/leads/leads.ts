import { ChangeDetectionStrategy, Component, computed, HostListener, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CONVERSATION, LEADS, leadById, SCREENING } from '../../data/leads';
import { CLOSED_STAGES, Lead, STAGES } from '../../data/models';
import { PROPERTIES, propertyById, propertyName } from '../../data/properties';
import { Icon } from '../../shared/icon';
import { NextStep, StageBadge } from '../../shared/ui';

type View = 'open' | 'review' | 'info' | 'waiting' | 'optout' | 'all';

@Component({
  selector: 'app-leads',
  imports: [RouterLink, FormsModule, Icon, StageBadge, NextStep],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './leads.html',
  styleUrl: './leads.scss',
})
export class Leads {
  private readonly router = inject(Router);

  /** Bound from the route (/leads/:id). */
  readonly id = input<string>();

  protected readonly view = signal<View>('open');
  protected readonly q = signal('');
  protected readonly stage = signal('');
  protected readonly source = signal('');
  protected readonly property = signal('');
  protected readonly agent = signal('');
  protected readonly flag = signal('');
  protected readonly tab = signal<'overview' | 'conversation' | 'tours' | 'notes' | 'audit'>('overview');
  protected readonly cursor = signal(0);

  protected readonly stages = STAGES;
  protected readonly properties = PROPERTIES;
  protected readonly propertyName = propertyName;
  protected readonly conversation = CONVERSATION;

  protected readonly views: { key: View; label: string }[] = [
    { key: 'open', label: 'All open' },
    { key: 'review', label: 'Ready for review' },
    { key: 'info', label: 'Needs info' },
    { key: 'waiting', label: 'Waiting on lead' },
    { key: 'optout', label: 'Opted out' },
    { key: 'all', label: 'All leads' },
  ];

  private inView(l: Lead, v: View) {
    switch (v) {
      case 'open': return !CLOSED_STAGES.includes(l.stage);
      case 'review': return l.stage === 'Ready for review';
      case 'info': return !!l.needsInfo;
      case 'waiting': return l.next.kind === 'wait' && !CLOSED_STAGES.includes(l.stage);
      case 'optout': return l.stage === 'Opted out';
      default: return true;
    }
  }

  protected countView(v: View) {
    return LEADS.filter((l) => this.inView(l, v)).length;
  }

  protected readonly flags = [
    { key: 'info', label: 'Needs info', n: LEADS.filter((l) => l.needsInfo).length },
    { key: 'optout', label: 'Opted out', n: LEADS.filter((l) => l.stage === 'Opted out').length },
    { key: 'check', label: 'Has check items', n: LEADS.filter((l) => l.checkItems).length },
    { key: 'question', label: 'Open question', n: LEADS.filter((l) => l.openQuestion).length },
  ];

  protected readonly list = computed(() => {
    const q = this.q().trim().toLowerCase();
    return LEADS.filter((l) => this.inView(l, this.view()))
      .filter((l) => !q || `${l.name} ${propertyName(l.propertyId)} ${l.email ?? ''} ${l.phone ?? ''}`.toLowerCase().includes(q))
      .filter((l) => !this.stage() || l.stage === this.stage())
      .filter((l) => !this.source() || l.source === this.source())
      .filter((l) => !this.property() || l.propertyId === this.property())
      .filter((l) => !this.agent() || l.agent === this.agent())
      .filter((l) => {
        switch (this.flag()) {
          case 'info': return !!l.needsInfo;
          case 'optout': return l.stage === 'Opted out';
          case 'check': return !!l.checkItems;
          case 'question': return !!l.openQuestion;
          default: return true;
        }
      });
  });

  protected readonly lead = computed(() => leadById(this.id()));
  protected readonly prop = computed(() => propertyById(this.lead()?.propertyId));
  protected readonly screening = computed(
    () => (SCREENING[this.id() ?? ''] as (typeof SCREENING)[string] | undefined) ?? null,
  );
  protected readonly readyCount = LEADS.filter((l) => l.stage === 'Ready for review').length;

  protected toggleFlag(key: string) {
    this.flag.set(this.flag() === key ? '' : key);
  }

  protected setView(v: View) {
    this.view.set(v);
    this.cursor.set(0);
  }

  protected openLongestWaiting() {
    const ready = LEADS.filter((l) => l.stage === 'Ready for review');
    this.router.navigate(['/leads', ready[ready.length - 1].id]);
  }

  /** ↑ ↓ to move, Enter to open (only when focus is not in a form field). */
  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(t.tagName)) return;
    const n = this.list().length;
    if (!n) return;
    if (e.key === 'ArrowDown') { this.cursor.set(Math.min(n - 1, this.cursor() + 1)); e.preventDefault(); }
    if (e.key === 'ArrowUp') { this.cursor.set(Math.max(0, this.cursor() - 1)); e.preventDefault(); }
    if (e.key === 'Enter') this.router.navigate(['/leads', this.list()[this.cursor()].id]);
  }
}
