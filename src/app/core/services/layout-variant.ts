import { Service, signal } from '@angular/core';

/**
 * Layout variants of the app shell: the full layout, the minimal layout of content pages
 * (legal pages and case study) and the minimal layout of the error page.
 */
export type LayoutVariantName = 'default' | 'minimal' | 'error';

/**
 * Colour scheme of the app shell, independent of the layout variant:
 * light (sand) or dark (charcoal).
 */
export type LayoutTheme = 'light' | 'dark';

/**
 * Shared state of the app shell. Pages write it, header and footer read it.
 */
@Service()
export class LayoutVariant {
  current = signal<LayoutVariantName>('default');
  footerLabel = signal<string>('');
  theme = signal<LayoutTheme>('light');
}
