import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PROPERTIES, selfTourText } from '../../data/properties';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-properties',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './properties.html',
  styleUrl: './properties.scss',
})
export class Properties {
  protected readonly q = signal('');
  protected readonly pilot = signal<'all' | 'pilot' | 'not'>('all');
  protected readonly occupancy = signal('');
  protected readonly missingCriteria = signal(false);
  protected readonly selfTourReady = signal(false);
  protected readonly layout = signal<'cards' | 'table'>('cards');
  protected readonly selfTourText = selfTourText;

  protected readonly list = computed(() => {
    const q = this.q().trim().toLowerCase();
    return PROPERTIES.filter((p) => !q || `${p.address} ${p.city} ${p.id} ${p.unit}`.toLowerCase().includes(q))
      .filter((p) => this.pilot() === 'all' || (this.pilot() === 'pilot' ? p.pilot : !p.pilot))
      .filter((p) => !this.occupancy() || (this.occupancy() === 'vacant' ? p.vacant : !p.vacant))
      .filter((p) => !this.missingCriteria() || !p.ownerCriteria)
      .filter((p) => !this.selfTourReady() || (p.vacant && p.lockboxReady));
  });

  protected readonly stats = {
    pilot: PROPERTIES.filter((p) => p.pilot).length,
    vacant: PROPERTIES.filter((p) => p.vacant).length,
    occupied: PROPERTIES.filter((p) => !p.vacant).length,
    ready: PROPERTIES.filter((p) => p.vacant && p.lockboxReady).length,
    missing: PROPERTIES.filter((p) => !p.ownerCriteria).length,
  };

  protected money(n: number) {
    return '$' + n.toLocaleString('en-US');
  }
}
