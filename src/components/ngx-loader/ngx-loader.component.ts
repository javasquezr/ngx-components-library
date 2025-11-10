import { Component, Input } from '@angular/core';

export type LoaderType = 'spinner' | 'dots' | 'bars';
export type LoaderSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'ngx-loader',
  templateUrl: './ngx-loader.component.html',
  styleUrls: ['./ngx-loader.component.scss']
})
export class NgxLoaderComponent {
  @Input() type: LoaderType = 'spinner';
  @Input() size: LoaderSize = 'medium';
  @Input() color: string = 'primary';
  @Input() text: string = '';
  @Input() show: boolean = true;

  /**
   * Obtener tamaño del spinner
   */
  getSpinnerSize(): number {
    const sizes: { [key: string]: number } = {
      small: 30,
      medium: 50,
      large: 70
    };
    return sizes[this.size] || 50;
  }

  /**
   * Obtener clase CSS
   */
  getLoaderClass(): string {
    return `loader-${this.type} loader-${this.size}`;
  }
}
