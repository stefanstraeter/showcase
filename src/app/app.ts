import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutVariant } from '@core/services/layout-variant';
import { Footer } from '@layout/footer/footer';
import { Header } from '@layout/header/header';

const DARK_BODY_CLASS = 'body--dark';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly layoutVariant = inject(LayoutVariant);
  private readonly document = inject(DOCUMENT);

  protected readonly title = signal('showcase');

  /**
   * Keeps the body background in sync with the layout theme, so the areas outside
   * the page (overscroll, browser bars) match the dark pages.
   */
  constructor() {
    effect(() => {
      const isDarkTheme = this.layoutVariant.theme() === 'dark';
      this.document.body.classList.toggle(DARK_BODY_CLASS, isDarkTheme);
    });
  }
}
