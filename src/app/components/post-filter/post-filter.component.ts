import { Component, effect, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { SelectModule } from 'primeng/select';
import { PostFilterService } from './post-filter.service';

export interface FilterOptions {
  sortBy: string;
  showVerifiedOnly: boolean;
  contentTypes: string[];
}

@Component({
  selector: 'app-post-filter',
  providers: [PostFilterService],
  imports: [FormsModule, SelectModule, ButtonModule, ChipModule],
  templateUrl: './post-filter.component.html',
  styleUrls: ['./post-filter.component.scss'],
})
export class PostFilterComponent {
  @Output() filterChange = new EventEmitter<FilterOptions>();

  readonly filterService = inject(PostFilterService);

  readonly emitFilterEffect = effect(() => {
    this.filterChange.emit(this.filterService.filters());
  });
}
