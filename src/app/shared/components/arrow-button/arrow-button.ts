import { NgTemplateOutlet } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgTemplateOutlet, RouterLink],
  selector: 'app-arrow-button',
  styleUrl: './arrow-button.scss',
  templateUrl: './arrow-button.html',
})
export class ArrowButton {
  readonly direction = input<'up' | 'down' | 'left' | 'right'>('down');
  readonly size = input<'small' | 'large'>('large');
  readonly link = input<string>();
  readonly label = input.required<string>();
  readonly fragment = input<string>();
  readonly pressed = output<void>();
}
