import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CONFLICTS, COSTS, DECISIONS_OPEN, RISKS } from '../../data/project';
import { Icon } from '../../shared/icon';

const KEY = 'estateflow.risks.notes';

interface Note {
  ref: string;
  text: string;
  at: string;
}

function load(): Note[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

@Component({
  selector: 'app-risks',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './risks.html',
  styleUrl: './project.scss',
})
export class Risks {
  protected readonly decisions = DECISIONS_OPEN;
  protected readonly risks = RISKS;
  protected readonly costs = COSTS;
  protected readonly costMax = Math.max(...COSTS.map((c) => c.cost));
  protected readonly costSum = COSTS.reduce((a, c) => a + c.cost, 0);
  protected readonly costBuy = COSTS.filter((c) => c.decision === 'Buy').reduce((a, c) => a + c.cost, 0);

  protected readonly sevFilter = signal('All');
  protected readonly costFilter = signal('All');
  protected readonly answering = signal<string | null>(null);
  protected readonly draft = signal('');
  protected readonly notes = signal<Note[]>(load());

  protected readonly conflicts = computed(() => {
    const f = this.sevFilter();
    return f === 'All' ? CONFLICTS : CONFLICTS.filter((c) => c.sev === f);
  });
  protected readonly costList = computed(() => {
    const f = this.costFilter();
    if (f === 'All') return COSTS;
    if (f === 'No decision') return COSTS.filter((c) => c.decision === 'No decision recorded');
    return COSTS.filter((c) => c.decision === f);
  });

  protected sevCount(s: string) {
    return s === 'All' ? CONFLICTS.length : CONFLICTS.filter((c) => c.sev === s).length;
  }
  protected answerFor(ref: string) {
    return this.notes().find((n) => n.ref === ref);
  }

  protected startAnswer(ref: string) {
    this.answering.set(ref);
    this.draft.set(this.answerFor(ref)?.text ?? '');
  }
  protected save(ref: string, text = this.draft()) {
    if (!text.trim()) return;
    const note: Note = { ref, text: text.trim(), at: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) };
    this.notes.update((ns) => [note, ...ns.filter((n) => n.ref !== ref)]);
    this.persist();
    this.answering.set(null);
  }
  protected clear() {
    this.notes.set([]);
    this.persist();
  }
  private persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.notes()));
    } catch {
      /* storage unavailable */
    }
  }
  protected copyLog() {
    const text = this.notes().map((n) => `${n.ref}: ${n.text} (${n.at})`).join('\n') || 'No decisions recorded yet.';
    navigator.clipboard?.writeText(text);
  }
}
