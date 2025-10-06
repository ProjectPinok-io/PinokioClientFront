import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { OpinionPopoverComponent } from '../../components/opinion-popover/opinion-popover.component';
import { PostAuditComponent } from '../../components/post-audit.component/post-audit.component';
import { PostFilterComponent } from '../../components/post-filter/post-filter.component';
import { formatNumber, formatTimestamp } from '../../utils/formatters';
import { LandingPageService } from './landing-page.service';

@Component({
  selector: 'app-landing-page',
  providers: [LandingPageService],
  imports: [
    CommonModule,
    OpinionPopoverComponent,
    CardModule,
    PostFilterComponent,
    AvatarModule,
    ButtonModule,
    PostAuditComponent,
  ],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss'],
})
export class LandingPageComponent {
  readonly service = inject(LandingPageService);
  readonly formatTimestamp = formatTimestamp;
  readonly formatNumber = formatNumber;

  onFilterChange(options: { sortBy: string; showVerifiedOnly: boolean; contentTypes: string[] }) {
    this.service.setFilterOptions(options);
  }
}
