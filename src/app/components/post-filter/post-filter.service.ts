import { computed, Injectable, signal } from '@angular/core';
import { FilterOptions } from './post-filter.component';

@Injectable()
export class PostFilterService {
  readonly sortOptions = signal([
    { label: ' Najnowsze', value: 'recent', icon: 'pi pi-clock' },
    { label: ' Najczęściej lubiane', value: 'likes', icon: 'pi pi-heart' },
    { label: ' Najczęściej udostępniane', value: 'retweets', icon: 'pi pi-refresh' },
    { label: ' Najwięcej odpowiedzi', value: 'replies', icon: 'pi pi-comment' },
  ]);
  readonly showVerifiedOnly = signal(false);
  readonly contentTypes = signal<string[]>([]);
  readonly selectedSort = signal(this.sortOptions()[0]);

  setSort(option: { label: string; value: string; icon: string }) {
    this.selectedSort.set(option);
    console.log(this.selectedSort());
    console.log(this.sortOptions());
  }

  readonly filters = computed<FilterOptions>(() => ({
    sortBy: this.selectedSort().value,
    showVerifiedOnly: this.showVerifiedOnly(),
    contentTypes: this.contentTypes(),
  }));

  toggleVerified() {
    this.showVerifiedOnly.update((v) => !v);
  }

  toggleContentType(value: string) {
    this.contentTypes.update((types) =>
      types.includes(value) ? types.filter((v) => v !== value) : [...types, value],
    );
  }

  clear() {
    this.showVerifiedOnly.set(false);
    this.contentTypes.set([]);
    this.selectedSort.set(this.sortOptions()[0]);
  }
}
