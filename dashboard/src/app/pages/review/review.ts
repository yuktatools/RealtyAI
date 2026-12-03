import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { REVIEW_ITEMS, ReviewItem } from '../../data/ai';
import { Icon } from '../../shared/icon';

const GROUP_INFO: Record<ReviewItem['group'], { icon: string; note: string }> = {
  'Email classification': { icon: 'mail', note: 'The classifier was not sure, or the email is a question only a person should answer.' },
  'Lead extraction': { icon: 'clipboard', note: 'A field is missing, unmatched or ambiguous. The extractor flags it and never guesses.' },
  'Text intent': { icon: 'message', note: 'A reply that could mean more than one thing. No automatic action is taken on a guess.' },
  'Failed output validation': { icon: 'octagon', note: 'The model output failed the JSON schema, so nothing was saved for that field.' },
};

@Component({
  selector: 'app-review',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './review.html',
  styleUrl: './review.scss',
})
export class Review {
  protected readonly tab = signal<'queue' | 'emails' | 'intent'>('queue');
  protected readonly state = signal<'needs' | 'manual' | 'resolved'>('needs');
  protected readonly type = signal('');
  protected readonly selectedId = signal<string | null>(REVIEW_ITEMS[0].id);
  protected readonly choice = signal<string | null>(null);
  protected readonly note = signal('');
  /** On phones the detail opens over the list. */
  protected readonly mobileDetail = signal(false);

  protected readonly groups = computed(() => {
    const items = REVIEW_ITEMS.filter((i) => !this.type() || i.group === this.type());
    const names = [...new Set(items.map((i) => i.group))];
    return names.map((g) => ({ name: g, ...GROUP_INFO[g], items: items.filter((i) => i.group === g) }));
  });
  protected readonly types = Object.keys(GROUP_INFO);
  protected readonly item = computed(() => REVIEW_ITEMS.find((i) => i.id === this.selectedId()) ?? null);

  protected select(id: string) {
    this.selectedId.set(id);
    this.choice.set(null);
    this.note.set('');
    this.mobileDetail.set(true);
  }

  protected pct(n: number) {
    return ((n - 0.5) / 0.49) * 100;
  }
}
