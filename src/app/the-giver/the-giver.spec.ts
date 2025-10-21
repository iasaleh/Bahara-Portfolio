import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheGiver } from './the-giver';

describe('TheGiver', () => {
  let component: TheGiver;
  let fixture: ComponentFixture<TheGiver>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TheGiver]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TheGiver);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
