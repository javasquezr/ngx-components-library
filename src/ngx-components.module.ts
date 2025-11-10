import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Components
import { NgxNotifyComponent } from './components/ngx-notify/ngx-notify.component';
import { NgxLoaderComponent } from './components/ngx-loader/ngx-loader.component';
import { NgxConfirmDialogComponent } from './components/ngx-confirm-dialog/ngx-confirm-dialog.component';
import { NgxPaginationComponent } from './components/ngx-pagination/ngx-pagination.component';
import { NgxThemeToggleComponent } from './components/ngx-theme-toggle/ngx-theme-toggle.component';

@NgModule({
  declarations: [
    NgxNotifyComponent,
    NgxLoaderComponent,
    NgxConfirmDialogComponent,
    NgxPaginationComponent,
    NgxThemeToggleComponent
  ],
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  exports: [
    NgxNotifyComponent,
    NgxLoaderComponent,
    NgxConfirmDialogComponent,
    NgxPaginationComponent,
    NgxThemeToggleComponent
  ]
})
export class NgxComponentsModule { }

