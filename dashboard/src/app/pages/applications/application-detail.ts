import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { leadById } from '../../data/leads';
import { Icon } from '../../shared/icon';

const DRAFT_BODY = `Hello Harold,

Both RentSpree reports for 22 Birch Ct are in. The table above has the figures side by side.

Household: 2 adults, 1 cat. Requested move-in Mar 15, 2027. Listing rent $1,850.

Combined verified income is $5,800 per month (3.1× rent). During screening the household stated $7,000 per month (3.8× rent); both figures are shown.

One document is still outstanding for Sam Rivera: a second pay stub.

Background and eviction checks returned no records for either applicant.

The full reports are attached.`;

@Component({
  selector: 'app-application-detail',
  imports: [RouterLink, FormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './application-detail.html',
  styleUrl: './application-detail.scss',
})
export class ApplicationDetail {
  readonly id = input<string>();
  /** The sample walkthrough has full detail for Jordan Ellis; other ids show the same layout. */
  protected readonly lead = computed(() => leadById(this.id()) ?? leadById('L-1001')!);

  protected readonly subject = signal('Application summary: 22 Birch Ct (Jordan Ellis and Sam Rivera)');
  protected readonly body = signal(DRAFT_BODY);
  protected readonly rec = signal<string | null>(null);
  protected readonly conditions = signal('');

  protected readonly stages = ['Collecting adult emails', 'Invites pending', 'In progress', 'Complete', 'Landlord review', 'Decided'];
  protected readonly current = 3;

  protected scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected readonly recOptions = [
    { key: 'Approve', note: 'Recommend that the landlord accepts the application as submitted.' },
    { key: 'Approve with conditions', note: 'Recommend acceptance with conditions that you write below.' },
    { key: 'Decline', note: 'Recommend that the landlord does not proceed.' },
  ];

  protected readonly rows = [
    { label: 'Credit', verified: true, a: '712', aSub: 'Range 700–749', b: '688', bSub: 'Range 650–699', mono: true },
    { label: 'Background check', verified: true, a: 'No records found', b: 'No records found' },
    { label: 'Monthly income, verified', verified: true, a: '$3,600', aSub: 'Source: Two recent pay stubs', b: '$2,200', bSub: 'Source: Employer letter', mono: true },
    { label: 'Monthly income, stated', verified: false, a: '$4,200', aCheck: 'Check: differs by $600', b: '$2,800', bCheck: 'Check: differs by $600', mono: true, hl: true },
    { label: 'Rental history', verified: true, a: '3 years at current address; landlord reference on file', b: '3 years at current address (same lease as Jordan Ellis)' },
    { label: 'Eviction history', verified: true, a: 'None reported', b: 'None reported' },
  ];
}
