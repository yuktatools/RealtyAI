import { Routes } from '@angular/router';

const page = (title: string) => `${title} · EstateFlow AI`;

export const routes: Routes = [
  { path: '', title: page('Dashboard'), loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard) },
  { path: 'leads', title: page('Leads'), loadComponent: () => import('./pages/leads/leads').then((m) => m.Leads) },
  { path: 'leads/:id', title: page('Lead'), loadComponent: () => import('./pages/leads/leads').then((m) => m.Leads) },
  { path: 'review', title: page('Review queue'), loadComponent: () => import('./pages/review/review').then((m) => m.Review) },
  { path: 'tours', title: page('Tours'), loadComponent: () => import('./pages/tours/tours').then((m) => m.Tours) },
  { path: 'applications', title: page('Applications'), loadComponent: () => import('./pages/applications/applications').then((m) => m.Applications) },
  { path: 'applications/:id', title: page('Application'), loadComponent: () => import('./pages/applications/application-detail').then((m) => m.ApplicationDetail) },
  { path: 'properties', title: page('Properties'), loadComponent: () => import('./pages/properties/properties').then((m) => m.Properties) },
  { path: 'properties/:id', title: page('Property'), loadComponent: () => import('./pages/properties/property-detail').then((m) => m.PropertyDetail) },
  { path: 'controls', title: page('AI controls'), loadComponent: () => import('./pages/controls/controls').then((m) => m.Controls) },
  { path: 'project', title: page('Project overview'), loadComponent: () => import('./pages/project/overview').then((m) => m.Overview) },
  { path: 'project/backlog', title: page('Backlog & architecture'), loadComponent: () => import('./pages/project/backlog').then((m) => m.Backlog) },
  { path: 'project/plan', title: page('Release plan'), loadComponent: () => import('./pages/project/plan').then((m) => m.Plan) },
  { path: 'project/quality', title: page('Test, UAT & go-live'), loadComponent: () => import('./pages/project/quality').then((m) => m.Quality) },
  { path: 'project/risks', title: page('Risks, decisions & costs'), loadComponent: () => import('./pages/project/risks').then((m) => m.Risks) },
  { path: '**', redirectTo: '' },
];
