# 🧩 ngx-components-library

Librería de componentes reutilizables para Angular.

## 🎯 Componentes

### 1. ngx-notify
Sistema de notificaciones animadas tipo toast, configurable en tiempo, tipo y posición.

**Uso:**
```html
<ngx-notify
  [message]="'Operación exitosa'"
  [type]="'success'"
  [duration]="3000"
  [position]="'top-right'"
  [show]="showNotification">
</ngx-notify>
```

### 2. ngx-loader
Spinner o indicador de carga reutilizable, configurable por input (color, tipo, texto).

**Uso:**
```html
<ngx-loader
  [type]="'spinner'"
  [size]="'medium'"
  [color]="'#3f51b5'"
  [text]="'Cargando...'"
  [show]="isLoading">
</ngx-loader>
```

### 3. ngx-confirm-dialog
Modal de confirmación con inputs personalizables (título, mensaje, botones).

**Uso:**
```html
<ngx-confirm-dialog
  [show]="showDialog"
  [title]="'Eliminar'"
  [message]="'¿Estás seguro?'"
  [confirmText]="'Eliminar'"
  [cancelText]="'Cancelar'"
  (confirm)="onConfirm()"
  (cancel)="onCancel()">
</ngx-confirm-dialog>
```

### 4. ngx-pagination
Componente de paginación genérico adaptable a cualquier lista.

**Uso:**
```html
<ngx-pagination
  [currentPage]="currentPage"
  [totalPages]="totalPages"
  [totalItems]="totalItems"
  [pageSize]="10"
  (pageChange)="onPageChange($event)">
</ngx-pagination>
```

### 5. ngx-theme-toggle
Interruptor de modo claro/oscuro global con persistencia en localStorage.

**Uso:**
```html
<ngx-theme-toggle (themeChange)="onThemeChange($event)"></ngx-theme-toggle>
```

## 📦 Instalación

```bash
npm install
```

## 🚀 Uso

### 1. Importar el módulo

```typescript
import { NgModule } from '@angular/core';
import { NgxComponentsModule } from 'ngx-components-library';

@NgModule({
  imports: [
    NgxComponentsModule
  ]
})
export class AppModule { }
```

### 2. Usar los componentes

```html
<!-- Notificación -->
<ngx-notify
  [message]="'Operación exitosa'"
  [type]="'success'"
  [duration]="3000"
  [position]="'top-right'"
  [show]="showNotification">
</ngx-notify>

<!-- Loader -->
<ngx-loader
  [type]="'spinner'"
  [size]="'medium'"
  [text]="'Cargando...'"
  [show]="isLoading">
</ngx-loader>

<!-- Confirm Dialog -->
<ngx-confirm-dialog
  [show]="showDialog"
  [title]="'Eliminar'"
  [message]="'¿Estás seguro?'"
  (confirm)="onConfirm()"
  (cancel)="onCancel()">
</ngx-confirm-dialog>

<!-- Pagination -->
<ngx-pagination
  [currentPage]="currentPage"
  [totalPages]="10"
  [totalItems]="100"
  (pageChange)="onPageChange($event)">
</ngx-pagination>

<!-- Theme Toggle -->
<ngx-theme-toggle (themeChange)="onThemeChange($event)"></ngx-theme-toggle>
```

## 📝 Licencia

MIT License

---

**Desarrollado con ❤️ usando Angular**
