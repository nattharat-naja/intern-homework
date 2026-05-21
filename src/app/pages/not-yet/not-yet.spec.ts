import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotYet } from './not-yet';

describe('NotYet', () => {
  let component: NotYet;
  let fixture: ComponentFixture<NotYet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotYet],
    }).compileComponents();

    fixture = TestBed.createComponent(NotYet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
