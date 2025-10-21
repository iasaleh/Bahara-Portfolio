import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-afghan-tea',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './afghan-tea.html',
  styleUrl: './afghan-tea.css'
})
export class AfghanTea {
   /** Whether the lightbox overlay is visible */
  lightboxOpen = false;

  /** Currently displayed image source in the lightbox */
  lightboxSrc = '';

  /** Alt text for the lightbox image */
  lightboxAlt = '';

  /**
   * Opens the lightbox with a given image source and optional alt text
   * @param src - image path (e.g. assets/images/...)
   * @param alt - alternative description for accessibility
   */
  openLightbox(src: string, alt: string = ''): void {
    this.lightboxSrc = src;
    this.lightboxAlt = alt;
    this.lightboxOpen = true;
  }

  /** Closes the lightbox overlay */
  closeLightbox(): void {
    this.lightboxOpen = false;
  }

  /** Handles ESC key press to close the lightbox */
  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.closeLightbox();
  }

  /** Gets the current year for the copyright notice */
  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}
