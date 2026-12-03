import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  Activity, Archive, ArrowDown, ArrowRight, ArrowUp, Ban, Bot, Building2, Calendar, CalendarDays,
  ChartColumn, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, CircleX, ClipboardCheck,
  ClipboardList, Clock, Copy, DollarSign, Download, Eye, FileText, Filter, Flag, FlaskConical,
  FolderOpen, GitBranch, History, House, Inbox, Info, KeyRound, LayoutDashboard, LayoutGrid, List,
  ListChecks, Lock, LucideAngularModule, LucideIconData, Mail, MapPin, Menu, MessageSquare, Minus,
  OctagonAlert, Pause, Pencil, Phone, Play, Plug, Plus, Repeat, Rocket, Scale, Search, Send, Shield,
  ShieldCheck, SlidersHorizontal, Sparkles, Target, Trash2, TrendingUp, TriangleAlert, User, Users,
  X, Zap,
} from 'lucide-angular';

/** Every icon the app uses, by a short name. Add new ones here. */
const ICONS: Record<string, LucideIconData> = {
  activity: Activity, archive: Archive, 'arrow-down': ArrowDown, 'arrow-right': ArrowRight,
  'arrow-up': ArrowUp, ban: Ban, bot: Bot, building: Building2, calendar: Calendar,
  'calendar-days': CalendarDays, chart: ChartColumn, check: Check, 'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight, 'circle-check': CircleCheck,
  'circle-x': CircleX, 'clipboard-check': ClipboardCheck, clipboard: ClipboardList, clock: Clock,
  copy: Copy, dollar: DollarSign, download: Download, eye: Eye, file: FileText, filter: Filter,
  flag: Flag, flask: FlaskConical, folder: FolderOpen, branch: GitBranch, history: History,
  house: House, inbox: Inbox, info: Info, key: KeyRound, dashboard: LayoutDashboard,
  grid: LayoutGrid, list: List, 'list-checks': ListChecks, lock: Lock, mail: Mail, pin: MapPin,
  menu: Menu, message: MessageSquare, minus: Minus, octagon: OctagonAlert, pause: Pause,
  pencil: Pencil, phone: Phone, play: Play, plug: Plug, plus: Plus, repeat: Repeat, rocket: Rocket,
  scale: Scale, search: Search, send: Send, shield: Shield, 'shield-check': ShieldCheck,
  sliders: SlidersHorizontal, sparkles: Sparkles, target: Target, trash: Trash2, trend: TrendingUp,
  warn: TriangleAlert, user: User, users: Users, x: X, zap: Zap,
};

@Component({
  selector: 'app-icon',
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<lucide-icon [img]="data()" [size]="size()" [strokeWidth]="stroke()" />`,
  styles: `:host { display: inline-flex; line-height: 0; vertical-align: -2px; flex-shrink: 0; }`,
})
export class Icon {
  readonly name = input.required<string>();
  readonly size = input(14);
  readonly stroke = input(2);
  protected readonly data = computed(() => ICONS[this.name()] ?? Info);
}
