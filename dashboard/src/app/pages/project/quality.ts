import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STORIES } from '../../data/ai';
import { GO_LIVE, METRICS, MONITORING, TEST_LAYERS, UAT_SCRIPTS } from '../../data/project';
import { relative } from '../../shared/dates';
import { Icon } from '../../shared/icon';

type Tab = 'tests' | 'uat' | 'pilot' | 'golive' | 'monitoring';
type Result = 'pass' | 'fail';
const KEY = 'estateflow.quality.records';

function load(): Record<string, Result> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

@Component({
  selector: 'app-quality',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quality.html',
  styleUrl: './project.scss',
})
export class Quality {
  protected readonly tab = signal<Tab>('tests');
  protected readonly evalFilter = signal<'all' | 'none' | 'pass' | 'fail'>('all');
  /** Local records, kept in this browser only. Keys: story id, UAT id, "gl-n", "gng-n". */
  protected readonly rec = signal<Record<string, Result>>(load());

  protected readonly layers = TEST_LAYERS;
  protected readonly stories = STORIES;
  protected readonly uat = UAT_SCRIPTS;
  protected readonly goLive = GO_LIVE;
  protected readonly monitoring = MONITORING;
  protected readonly metrics = METRICS;
  protected readonly relative = relative;

  protected readonly gng = [
    'Compliance: 0 violations (stop the pilot that day if it fails)',
    'Accuracy: each AI service at its evaluation target',
    'Speed: 95% of leads get a first text within 5 minutes',
    'Agent time: at least 30% below the 2-week baseline',
    'Stability: fewer than 2% failed sends',
    'Adoption: both agents would keep using it',
  ];
  protected readonly rollback = [
    'Turn off one story switch: its work goes to the review queue',
    'Pause all outbound SMS with one switch',
    'Notify agents within 15 minutes',
    'Fix, re-run the evaluation set, switch back on after PO approval',
  ];

  protected count(prefix: string, r?: Result) {
    return Object.entries(this.rec()).filter(([k, v]) => k.startsWith(prefix) && (!r || v === r)).length;
  }
  protected readonly evalPass = computed(() => STORIES.filter((s) => this.rec()[s.id] === 'pass').length);
  protected readonly evalFail = computed(() => STORIES.filter((s) => this.rec()[s.id] === 'fail').length);
  protected readonly evalList = computed(() => {
    const f = this.evalFilter();
    return STORIES.filter((s) => f === 'all' || (f === 'none' ? !this.rec()[s.id] : this.rec()[s.id] === f));
  });

  protected set(key: string, r: Result) {
    this.rec.update((m) => {
      const next = { ...m };
      if (next[key] === r) delete next[key];
      else next[key] = r;
      return next;
    });
    this.save();
  }
  protected reset() {
    this.rec.set({});
    this.save();
  }
  private save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.rec()));
    } catch {
      /* storage unavailable */
    }
  }
}
