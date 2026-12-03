import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROPERTIES } from '../../data/properties';
import { APP_STAGES, APPLICATIONS, DRAFTS } from '../../data/workspace';
import { Icon } from '../../shared/icon';

const STAGE_BADGE: Record<string, { cls: string; icon: string }> = {
  Complete: { cls: 'ok', icon: 'circle-check' },
  'Collecting emails': { cls: 'info', icon: 'mail' },
  'In progress': { cls: 'info', icon: 'clock' },
  'Landlord review': { cls: '', icon: 'mail' },
};

@Component({
  selector: 'app-applications',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './applications.html',
  styleUrl: './applications.scss',
})
export class Applications {
  protected readonly stages = APP_STAGES;
  protected readonly apps = APPLICATIONS;
  protected readonly draftFilter = signal('All');
  protected readonly drafts = computed(() => {
    const f = this.draftFilter();
    if (f === 'All') return DRAFTS;
    if (f === 'Edited') return DRAFTS.filter((d) => d.edited);
    if (f === 'Sent') return DRAFTS.filter((d) => d.state === 'Sent');
    return DRAFTS.filter((d) => d.state === f);
  });
  protected readonly draftTabs = ['All', 'Awaiting recommendation', 'Edited', 'Ready to send', 'Sent'];
  protected readonly byProperty = PROPERTIES.filter((p) => p.pilot || p.id === 'P-107' || p.id === 'P-106' || p.id === 'P-108')
    .map((p) => {
      const app = APPLICATIONS.find((a) => a.property === p.address);
      return { p, n: app ? 1 : 0, note: app ? `1 ${app.stage.toLowerCase()}` : 'No applications' };
    });
  protected badge(stage: string) {
    return STAGE_BADGE[stage] ?? { cls: '', icon: 'file' };
  }
  protected draftCount(t: string) {
    if (t === 'All') return DRAFTS.length;
    if (t === 'Edited') return DRAFTS.filter((d) => d.edited).length;
    return DRAFTS.filter((d) => d.state === t).length;
  }
}
