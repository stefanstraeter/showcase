import { DecimalPipe } from '@angular/common';
import { afterNextRender, Component, ElementRef, signal, viewChild } from '@angular/core';

import { ABOUT_PHOTOS } from '@features/home/model/constants/about-photos';
import { AboutPhoto } from '@features/home/model/interfaces/about-photo';
import { ArrowButton } from '@shared/components/arrow-button/arrow-button';

const SCROLL_STEP_RATIO = 0.8;

@Component({
  imports: [DecimalPipe, ArrowButton],
  selector: 'app-photo-strip',
  styleUrl: './photo-strip.scss',
  templateUrl: './photo-strip.html',
  host: { '(window:resize)': 'updateScrollState()' },
})
export class PhotoStrip {
  private readonly list = viewChild.required<ElementRef<HTMLUListElement>>('list');

  readonly photos: AboutPhoto[] = ABOUT_PHOTOS;

  protected readonly progress = signal<number>(0);
  protected readonly isScrollable = signal<boolean>(false);

  /**
   * Measures the list once after the first render, when its width is known.
   */
  constructor() {
    afterNextRender((): void => {
      this.updateScrollState();
    });
  }

  /**
   * Reads the list's scroll position and stores whether it can scroll
   * and how far it has been scrolled (0 = start, 1 = end).
   */
  protected updateScrollState(): void {
    const list: HTMLUListElement = this.list().nativeElement;
    const maxScroll: number = list.scrollWidth - list.clientWidth;
    const hasOverflow: boolean = maxScroll > 0;
    this.isScrollable.set(hasOverflow);
    this.progress.set(hasOverflow ? list.scrollLeft / maxScroll : 0);
  }

  /**
   * Scrolls the list by most of its visible width in the given direction.
   * @param direction Which way to scroll.
   */
  protected scrollPhotos(direction: 'left' | 'right'): void {
    const list: HTMLUListElement = this.list().nativeElement;
    const step: number = list.clientWidth * SCROLL_STEP_RATIO;
    list.scrollBy({ left: direction === 'right' ? step : -step });
  }
}
