import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

type Person = { id: number; name: string; status: 'hired' | 'fired' };
type StatusFilter = 'all' | 'hired' | 'fired';

const people: Person[] = [
  { id: 1, name: 'Alice', status: 'hired' },
  { id: 2, name: 'Bob', status: 'fired' },
  { id: 3, name: 'Charlie', status: 'hired' },
  { id: 4, name: 'David', status: 'fired' },
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1>Hello Angular</h1>
    <p>See our people:</p>
    <label>
      <select [value]="statusFilter()" (change)="updateStatusFilter($event)">
        <option value="all">(all)</option>
        <option value="hired">hired</option>
        <option value="fired">fired</option>
      </select>
    </label><button (click)="statusFilter.set('all')">Reset</button>
    @for(person of visiblePeople(); track person.id) {
    <li>{{ person.name }} ({{ person.status }})</li>
    }
    <p>{{ count() }}: selected</p>
  `,
})
export class AppComponent {

  title = 'declarative-angular';

  readonly statusFilter = signal<StatusFilter>('all');
  readonly visiblePeople = computed(() => {
    const filter = this.statusFilter();
    return filter === 'all' ? people : people.filter(p => p.status === filter);
  });
  readonly count = computed(() => this.visiblePeople().length);

  constructor() {
    effect(() => {
      console.log('People:', this.visiblePeople());
    });
  }

  updateStatusFilter($event: Event) {
    const select = $event.target as HTMLSelectElement;
    this.statusFilter.set(select.value as StatusFilter);
  }
}
