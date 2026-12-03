import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EPICS, FIXED_RULES, SERVICES, STATE_SWITCHES, STORIES } from '../../data/ai';
import { ACTIVITY } from '../../data/workspace';
import { Icon } from '../../shared/icon';

type Tab = 'switches' | 'compliance' | 'quality' | 'integrations' | 'audit';

@Component({
  selector: 'app-controls',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './controls.html',
  styleUrl: './controls.scss',
})
export class Controls {
  protected readonly tab = signal<Tab>('switches');
  protected readonly smsPaused = signal(false);

  /** Local copies so the switches and sliders respond in the demo. */
  protected readonly storyOn = signal<Record<string, boolean>>(Object.fromEntries(STORIES.map((s) => [s.id, s.on])));
  protected readonly stateOn = signal<Record<string, boolean>>(Object.fromEntries(STATE_SWITCHES.map((s) => [s.code, false])));
  protected readonly thresholds = signal<Record<string, number>>(Object.fromEntries(SERVICES.map((s) => [s.name, s.threshold])));

  protected readonly epics = EPICS.map((e) => ({ ...e, stories: STORIES.filter((s) => s.epic === e.id) }));
  protected readonly services = SERVICES;
  protected readonly rules = FIXED_RULES;
  protected readonly states = STATE_SWITCHES;
  protected readonly audit = ACTIVITY;

  protected readonly onCount = computed(() => Object.values(this.storyOn()).filter(Boolean).length);
  protected epicOn(ids: { id: string }[]) {
    return ids.filter((s) => this.storyOn()[s.id]).length;
  }

  protected toggleStory(id: string) {
    this.storyOn.update((m) => ({ ...m, [id]: !m[id] }));
  }
  protected toggleState(code: string) {
    this.stateOn.update((m) => ({ ...m, [code]: !m[code] }));
  }
  protected setThreshold(name: string, v: number) {
    const n = Math.min(0.99, Math.max(0.5, Number(v) || 0.5));
    this.thresholds.update((m) => ({ ...m, [name]: n }));
  }

  protected readonly tabs: { key: Tab; label: string; icon: string; n?: number }[] = [
    { key: 'switches', label: 'AI switches', icon: 'sliders' },
    { key: 'compliance', label: 'Compliance monitor', icon: 'shield-check' },
    { key: 'quality', label: 'Quality and cost', icon: 'chart' },
    { key: 'integrations', label: 'Integrations', icon: 'plug' },
    { key: 'audit', label: 'Audit log', icon: 'history', n: 81 },
  ];

  protected readonly compliance = [
    { label: 'Opt-outs honored', value: '100%', note: '2 of 2 opt-outs, 0 texts after opt-out', ok: true },
    { label: 'STOP handled by rules first', value: '2 / 2', note: 'stop-keywords@v1 before any AI call', ok: true },
    { label: 'Soft opt-outs found by AI-06', value: '1', note: 'Confirmed by an agent before texts stopped', ok: true },
    { label: 'Blocked decision attempts', value: '2', note: 'System account tried an agent-only action; refused and logged', ok: true },
    { label: 'Automated rejections', value: '0', note: 'Only an agent can set Declined', ok: true },
    { label: 'Eligibility statements to leads', value: '0', note: 'AI-04 never tells a lead whether they qualify', ok: true },
  ];

  protected readonly quality = [
    { service: 'Email classifier', outputs: 64, corrections: 4, rate: '6.3%', cost: '$0.71' },
    { service: 'Lead extractor', outputs: 28, corrections: 3, rate: '10.7%', cost: '$0.48' },
    { service: 'Screening conversation', outputs: 142, corrections: 8, rate: '5.6%', cost: '$4.92' },
    { service: 'Inbound-text intent router', outputs: 114, corrections: 6, rate: '5.3%', cost: '$1.21' },
    { service: 'Summarizer / drafter', outputs: 23, corrections: 3, rate: '13.0%', cost: '$2.25' },
    { service: 'Photo check', outputs: 0, corrections: 0, rate: '—', cost: '$0.00' },
  ];

  protected readonly integrations = [
    { name: 'Shared inbox (E1)', status: 'Not connected', note: 'Demo: inquiry emails are sample data. Poll every 3 min when live.', icon: 'mail' },
    { name: 'Two-way SMS, 10DLC (E3)', status: 'Not connected', note: 'Provider is an open decision (Q2). STOP rules run first.', icon: 'message' },
    { name: 'Calendar (E4)', status: 'Not connected', note: 'Google or Microsoft 365 is an open decision (Q3).', icon: 'calendar' },
    { name: 'RentSpree (E6)', status: 'PDF upload', note: 'No API access yet (Q4). Report PDFs are uploaded by hand.', icon: 'file' },
  ];
}
