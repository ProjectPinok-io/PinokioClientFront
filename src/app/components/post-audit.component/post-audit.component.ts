import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { StyleClassModule } from 'primeng/styleclass';

@Component({
  selector: 'app-post-audit',
  standalone: true,
  imports: [CommonModule, TagModule, StyleClassModule],
  template: `
    <div class="audit-container">
      <div class="audit-header">
        <h4 class="audit-title">Wynik audytu i uzasadnienie</h4>
        <p-tag [value]="auditStatus()" [severity]="getSeverity()" [rounded]="true"></p-tag>
      </div>

      <div class="audit-details">
        <div class="detail-item">
          <i
            [class]="getCheckIcon(!auditData.isDisformative())"
            pStyleClass="@next"
            toggleIcon="pi-info-circle"
          ></i>
          <span class="detail-value">
            {{
              !auditData.isDisformative()
                ? 'Post napisany zgodnie z faktami.'
                : 'Post może zawierać nieścisłe informacje.'
            }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        padding: 0;
        margin-top: 1rem;
        border-top: 1px solid var(--surface-d);
      }

      .audit-container {
        padding: 1rem 0;
        width: 100%;
      }

      .audit-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.75rem;
      }

      .audit-title {
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-color-secondary);
        margin: 0;
      }

      .audit-details {
        display: flex;
        width: 100%;
        justify-content: space-between;
        gap: 0.5rem 1rem;
        padding-top: 0.5rem;
      }

      .detail-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .detail-label {
        font-weight: 500;
        color: var(--text-color-secondary);
        font-size: 0.9rem;
      }

      .detail-value {
        font-size: 0.9rem;
        color: var(--text-color);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostAuditComponent {
  readonly auditData = {
    isLegit: signal<boolean>(Math.random() > 0.3), // 70% chance of being legit
    isDisformative: signal<boolean>(Math.random() < 0.2), // 20% chance of being disformative
  };

  auditStatus = computed(() => {
    const isLegit = this.auditData.isLegit();
    const isDisformative = this.auditData.isDisformative();

    if (isLegit && !isDisformative) {
      return 'Zatwierdzone';
    } else if (isLegit && isDisformative) {
      return 'Wątpliwe';
    } else if (!isLegit && isDisformative) {
      return 'Szkodliwe';
    } else {
      return 'Wymaga audytu';
    }
  });

  getSeverity():
    | 'success'
    | 'secondary'
    | 'info'
    | 'warn'
    | 'danger'
    | 'contrast'
    | null
    | undefined {
    const status = this.auditStatus();
    switch (status) {
      case 'Zatwierdzone':
        return 'success';
      case 'Wątpliwe':
      case 'Wymaga audytu':
        return 'warn';
      case 'Szkodliwe':
        return 'danger';
      default:
        return 'warn';
    }
  }

  getCheckIcon(status: boolean): string {
    return status ? 'pi pi-check-circle' : 'pi pi-times-circle';
  }
}
