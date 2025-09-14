import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Structuraldirective } from './structuraldirective';

describe('Structuraldirective', () => {
  let component: Structuraldirective;
  let fixture: ComponentFixture<Structuraldirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Structuraldirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Structuraldirective);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
