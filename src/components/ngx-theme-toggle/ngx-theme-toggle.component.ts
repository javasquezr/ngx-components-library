import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'ngx-theme-toggle',
  templateUrl: './ngx-theme-toggle.component.html',
  styleUrls: ['./ngx-theme-toggle.component.scss']
})
export class NgxThemeToggleComponent implements OnInit {
  @Output() themeChange = new EventEmitter<'light' | 'dark'>();

  isDarkMode: boolean = false;

  ngOnInit(): void {
    this.loadTheme();
  }

  /**
   * Cargar tema desde LocalStorage
   */
  private loadTheme(): void {
    const stored = localStorage.getItem('ngx_theme');
    if (stored) {
      this.isDarkMode = stored === 'dark';
    } else {
      // Detectar preferencia del sistema
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    this.applyTheme();
  }

  /**
   * Aplicar tema
   */
  private applyTheme(): void {
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('ngx_theme', this.isDarkMode ? 'dark' : 'light');
    this.themeChange.emit(this.isDarkMode ? 'dark' : 'light');
  }

  /**
   * Toggle tema
   */
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
  }
}

