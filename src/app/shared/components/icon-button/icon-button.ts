import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-icon-button',
  styleUrl: './icon-button.scss',
  templateUrl: './icon-button.html',
})
export class IconButton {
  readonly label = input.required<string>();
  readonly icon = input<'menu' | 'close'>('menu');
}
