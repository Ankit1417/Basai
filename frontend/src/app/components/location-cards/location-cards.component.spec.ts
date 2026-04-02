import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationCardsComponent } from './location-cards.component';

describe('LocationCardsComponent', () => {
  let component: LocationCardsComponent;
  let fixture: ComponentFixture<LocationCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LocationCardsComponent]
    });
    fixture = TestBed.createComponent(LocationCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
