import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  selector: 'app-text-link',
  styleUrl: './text-link.scss',
  templateUrl: './text-link.html',
})
export class TextLink {
  readonly url = input<string>();
  readonly link = input<string>();
}
