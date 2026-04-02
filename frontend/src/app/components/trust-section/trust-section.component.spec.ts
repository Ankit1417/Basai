import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrustSectionComponent } from './trust-section.component';

describe('TrustSectionComponent', () => {
  let component: TrustSectionComponent;
  let fixture: ComponentFixture<TrustSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrustSectionComponent]
    });
    fixture = TestBed.createComponent(TrustSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
