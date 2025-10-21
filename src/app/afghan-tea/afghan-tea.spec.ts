import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfghanTea  } from './afghan-tea';

describe('EnchanteaCaseStudyComponent', () => {
  let component: AfghanTea ;
  let fixture: ComponentFixture<AfghanTea >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfghanTea] // standalone import
    }).compileComponents();

    fixture = TestBed.createComponent(AfghanTea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open the lightbox with provided image source', () => {
    const testSrc = 'assets/images/test.jpg';
    const testAlt = 'Test image';
    component.openLightbox(testSrc, testAlt);
    expect(component.lightboxOpen).toBeTrue();
    expect(component.lightboxSrc).toBe(testSrc);
    expect(component.lightboxAlt).toBe(testAlt);
  });

  it('should close the lightbox', () => {
    component.lightboxOpen = true;
    component.closeLightbox();
    expect(component.lightboxOpen).toBeFalse();
  });

  it('should close lightbox when Escape key is pressed', () => {
    component.openLightbox('assets/test.jpg');
    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    expect(component.lightboxOpen).toBeFalse();
  });
});
