import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'ngx-confirm-dialog',
  templateUrl: './ngx-confirm-dialog.component.html',
  styleUrls: ['./ngx-confirm-dialog.component.scss']
})
export class NgxConfirmDialogComponent {
  @Input() show: boolean = false;
  @Input() title: string = 'Confirmar';
  @Input() message: string = '¿Estás seguro?';
  @Input() confirmText: string = 'Confirmar';
  @Input() cancelText: string = 'Cancelar';
  @Input() confirmColor: string = 'primary';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  /**
   * Confirmar
   */
  onConfirm(): void {
    this.confirm.emit();
    this.show = false;
  }

  /**
   * Cancelar
   */
  onCancel(): void {
    this.cancel.emit();
    this.show = false;
  }
}

