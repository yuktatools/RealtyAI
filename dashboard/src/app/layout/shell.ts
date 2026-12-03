import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Icon } from '../shared/icon';

interface NavItem {
  label: string;
  icon: string;
  link: string;
  exact?: boolean;
  count?: number;
}

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  protected readonly open = signal(false);

  protected readonly workspace: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', link: '/', exact: true, count: 10 },
    { label: 'Leads', icon: 'users', link: '/leads' },
    { label: 'Review queue', icon: 'clipboard-check', link: '/review', count: 8 },
    { label: 'Tours', icon: 'calendar', link: '/tours' },
    { label: 'Applications', icon: 'file', link: '/applications' },
    { label: 'Properties', icon: 'building', link: '/properties' },
    { label: 'AI controls', icon: 'sliders', link: '/controls' },
  ];

  protected readonly project: NavItem[] = [
    { label: 'Project overview', icon: 'folder', link: '/project', exact: true },
    { label: 'Backlog & architecture', icon: 'list-checks', link: '/project/backlog' },
    { label: 'Release plan', icon: 'calendar-days', link: '/project/plan' },
    { label: 'Test, UAT & go-live', icon: 'flask', link: '/project/quality' },
    { label: 'Risks, decisions & costs', icon: 'scale', link: '/project/risks' },
  ];

  constructor() {
    // Close the mobile drawer after navigating and scroll to the top.
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.open.set(false);
        window.scrollTo({ top: 0 });
      });
  }
}
