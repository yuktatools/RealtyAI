import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEADS } from '../../data/leads';
import { CLOSED_STAGES, Stage, STAGES } from '../../data/models';
import { PROPERTIES, propertyById } from '../../data/properties';
import { TOURS } from '../../data/workspace';
import { Icon } from '../../shared/icon';
import { StageBadge } from '../../shared/ui';

@Component({
  selector: 'app-property-detail',
  imports: [RouterLink, Icon, StageBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './property-detail.html',
  styleUrl: './property-detail.scss',
})
export class PropertyDetail {
  readonly id = input<string>();
  protected readonly p = computed(() => propertyById(this.id()) ?? PROPERTIES[0]);

  /** Local toggles: changing them never approves anything. */
  protected readonly vacant = linkedSignal(() => this.p().vacant);
  protected readonly lockbox = linkedSignal(() => this.p().lockboxReady);
  protected readonly stageFilter = signal<Stage | 'all'>('all');

  protected readonly leads = computed(() => LEADS.filter((l) => l.propertyId === this.p().id));
  protected readonly openLeads = computed(() => this.leads().filter((l) => !CLOSED_STAGES.includes(l.stage)).length);
  protected readonly shownLeads = computed(() =>
    this.stageFilter() === 'all' ? this.leads() : this.leads().filter((l) => l.stage === this.stageFilter()),
  );
  protected readonly stages = STAGES;
  protected stageCount(s: Stage) {
    return this.leads().filter((l) => l.stage === s).length;
  }

  protected readonly tours = computed(() => TOURS.filter((t) => t.property === this.p().address && t.day >= 3));
  protected readonly app = computed(() => this.leads().find((l) => l.stage === 'Application complete' || l.stage === 'Application' || l.stage === 'Landlord review'));

  protected money(n: number) {
    return '$' + n.toLocaleString('en-US');
  }
}
