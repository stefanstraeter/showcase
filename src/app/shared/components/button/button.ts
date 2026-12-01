import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgTemplateOutlet, RouterLink],
  selector: 'app-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {
  readonly variant = input<'light' | 'dark'>('light');
  readonly link = input<string>('/');
  readonly fragment = input<string | undefined>(undefined);
  readonly href = input<string | undefined>(undefined);
  readonly download = input<boolean>(false);
}
