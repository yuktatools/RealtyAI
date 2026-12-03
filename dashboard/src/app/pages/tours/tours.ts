import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FOLLOW_UPS, Tour, TOUR_ALERTS, TOURS } from '../../data/workspace';
import { Icon } from '../../shared/icon';

const HOUR_PX = 54;
const FIRST_HOUR = 9;

@Component({
  selector: 'app-tours',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tours.html',
  styleUrl: './tours.scss',
})
export class Tours {
  protected readonly tab = signal<'schedule' | 'approvals' | 'followups'>('schedule');
  /** Phones start on the list view; the week grid needs room. */
  protected readonly mode = signal<'week' | 'list'>(window.matchMedia('(max-width: 760px)').matches ? 'list' : 'week');
  protected readonly agent = signal('');
  protected readonly status = signal('');

  protected readonly alerts = TOUR_ALERTS;
  protected readonly followUps = FOLLOW_UPS;
  protected readonly selfTours = TOURS.filter((t) => t.kind === 'self');

  protected readonly days = [
    { label: 'Mon, Mar 1' }, { label: 'Tue, Mar 2' }, { label: 'Wed, Mar 3' }, { label: 'Thu, Mar 4', today: true },
    { label: 'Fri, Mar 5' }, { label: 'Sat, Mar 6' }, { label: 'Sun, Mar 7' },
  ];
  protected readonly hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  protected readonly gridHeight = this.hours.length * HOUR_PX;

  protected readonly tours = computed(() =>
    TOURS.filter((t) => !this.agent() || t.agent === this.agent()).filter((t) => !this.status() || t.status === this.status()),
  );
  protected toursOn(day: number) {
    return this.tours().filter((t) => t.day === day);
  }
  protected countOn(day: number) {
    return TOURS.filter((t) => t.day === day).length;
  }

  /** Buffers: 30 min each side of upcoming agent tours. */
  protected readonly buffers = TOURS.filter((t) => t.kind === 'agent' && t.day >= 3 && !['Done', 'Cancelled', 'No-show'].includes(t.status));
  protected buffersOn(day: number) {
    return this.buffers.filter((t) => t.day === day);
  }

  protected top(h: number) {
    return (h - FIRST_HOUR) * HOUR_PX;
  }
  protected readonly half = HOUR_PX / 2;
  protected readonly nowTop = (10.6 - FIRST_HOUR) * HOUR_PX;

  protected time(h: number) {
    const hh = Math.floor(h);
    const mm = Math.round((h - hh) * 60);
    const suffix = hh >= 12 ? 'PM' : 'AM';
    return `${((hh + 11) % 12) + 1}:${mm.toString().padStart(2, '0')} ${suffix}`;
  }

  protected statusClass(t: Tour) {
    switch (t.status) {
      case 'Late +10m': case 'Move asked': case 'Pending': return 'warn';
      case 'Confirmed': return 'ok';
      case 'Not available': return 'grey';
      case 'Done': return 'done';
      case 'No-show': case 'Cancelled': return 'struck';
      default: return 'info';
    }
  }
  protected statusIcon(t: Tour) {
    const m: Record<string, string> = {
      Done: 'check', 'No-show': 'clock', Cancelled: 'x', 'Late +10m': 'clock', 'Move asked': 'repeat',
      Confirmed: 'circle-check', Pending: 'clock', 'Not available': 'lock', Scheduled: 'calendar',
    };
    return m[t.status];
  }
}
