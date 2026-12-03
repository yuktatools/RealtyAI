import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EPICS, SERVICES, STORIES, Story } from '../../data/ai';
import { ENABLERS, GUARDRAILS, OUT_OF_SCOPE } from '../../data/project';
import { Icon } from '../../shared/icon';

type Tab = 'stories' | 'epics' | 'enablers' | 'architecture';

@Component({
  selector: 'app-backlog',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './backlog.html',
  styleUrl: './project.scss',
})
export class Backlog {
  protected readonly tab = signal<Tab>('stories');
  protected readonly q = signal('');
  protected readonly epic = signal('');
  protected readonly sprint = signal('');
  protected readonly prio = signal('');
  protected readonly view = signal<'table' | 'board'>('table');
  protected readonly open = signal<string | null>(null);

  protected readonly epics = EPICS;
  protected readonly enablers = ENABLERS;
  protected readonly outOfScope = OUT_OF_SCOPE;
  protected readonly services = SERVICES;
  protected readonly guardrails = GUARDRAILS;

  protected readonly stories = computed(() => {
    const q = this.q().trim().toLowerCase();
    return STORIES.filter((s) => !q || `${s.id} ${s.title} ${s.target} ${s.service}`.toLowerCase().includes(q))
      .filter((s) => !this.epic() || s.epic === this.epic())
      .filter((s) => !this.sprint() || s.sprint === this.sprint())
      .filter((s) => !this.prio() || s.prio === this.prio());
  });

  protected readonly sprints = ['S1', 'S2', 'S3', 'S4'];
  protected byPrio(p: string) {
    return STORIES.filter((s) => s.prio === p).length;
  }
  protected storiesIn(sprint: string) {
    return this.stories().filter((s) => s.sprint === sprint);
  }
  protected epicTitle(id: string) {
    return EPICS.find((e) => e.id === id)?.title ?? '';
  }
  protected guardsFor(s: Story) {
    return GUARDRAILS.filter((g) => g.by.includes(s.id));
  }
  protected toggle(id: string) {
    this.open.set(this.open() === id ? null : id);
  }
  protected togglePrio(p: string) {
    this.prio.set(this.prio() === p ? '' : p);
  }
}
