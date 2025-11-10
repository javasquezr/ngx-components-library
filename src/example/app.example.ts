/**
 * Ejemplo de uso de los componentes ngx-components-library
 */

import { Component } from '@angular/core';

@Component({
  selector: 'app-example',
  template: `
    <div class="example-container">
      <h1>Ejemplos de Componentes ngx-components-library</h1>

      <!-- Notificación -->
      <section>
        <h2>ngx-notify</h2>
        <button (click)="showNotification = true">Mostrar Notificación</button>
        <ngx-notify
          [message]="'Operación exitosa'"
          [type]="'success'"
          [duration]="3000"
          [position]="'top-right'"
          [show]="showNotification">
        </ngx-notify>
      </section>

      <!-- Loader -->
      <section>
        <h2>ngx-loader</h2>
        <ngx-loader
          [type]="'spinner'"
          [size]="'medium'"
          [text]="'Cargando...'"
          [show]="true">
        </ngx-loader>
      </section>

      <!-- Confirm Dialog -->
      <section>
        <h2>ngx-confirm-dialog</h2>
        <button (click)="showDialog = true">Abrir Dialog</button>
        <ngx-confirm-dialog
          [show]="showDialog"
          [title]="'Confirmar'"
          [message]="'¿Estás seguro?'"
          (confirm)="onConfirm()"
          (cancel)="onCancel()">
        </ngx-confirm-dialog>
      </section>

      <!-- Pagination -->
      <section>
        <h2>ngx-pagination</h2>
        <ngx-pagination
          [currentPage]="currentPage"
          [totalPages]="10"
          [totalItems]="100"
          [pageSize]="10"
          (pageChange)="onPageChange($event)">
        </ngx-pagination>
      </section>

      <!-- Theme Toggle -->
      <section>
        <h2>ngx-theme-toggle</h2>
        <ngx-theme-toggle (themeChange)="onThemeChange($event)"></ngx-theme-toggle>
      </section>
    </div>
  `
})
export class AppExampleComponent {
  showNotification = false;
  showDialog = false;
  currentPage = 1;

  onConfirm(): void {
    console.log('Confirmado');
  }

  onCancel(): void {
    console.log('Cancelado');
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onThemeChange(theme: 'light' | 'dark'): void {
    console.log('Tema cambiado:', theme);
  }
}

