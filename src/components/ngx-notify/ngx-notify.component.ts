import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Subject, timer } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

@Component({
  selector: 'ngx-notify',
  templateUrl: './ngx-notify.component.html',
  styleUrls: ['./ngx-notify.component.scss']
})
export class NgxNotifyComponent implements OnInit, OnDestroy {
  @Input() message: string = '';
  @Input() type: NotificationType = 'info';
  @Input() duration: number = 3000;
  @Input() position: NotificationPosition = 'top-right';
  @Input() show: boolean = false;

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    if (this.show && this.duration > 0) {
      timer(this.duration).pipe(
        takeUntil(this.destroy$)
      ).subscribe(() => {
        this.show = false;
      });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Obtener clase CSS según el tipo
   */
  getNotificationClass(): string {
    return `notification-${this.type}`;
  }

  /**
   * Obtener icono según el tipo
   */
  getIcon(): string {
    const icons: { [key: string]: string } = {
      success: 'check_circle',
      error: 'error',
      warning: 'warning',
      info: 'info'
    };
    return icons[this.type] || 'info';
  }

  /**
   * Cerrar notificación
   */
  close(): void {
    this.show = false;
  }
}

