import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Parent } from './parent';
import { Child } from '../child/child';

describe('Parent', () => {
  let component: Parent;
  let fixture: ComponentFixture<Parent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Parent, Child] // ✅ Standalone components
    }).compileComponents();

    fixture = TestBed.createComponent(Parent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show message when child button is clicked', () => {
    const childButton: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    childButton.click(); // simulate click
    fixture.detectChanges();

    const messageElement = fixture.nativeElement.querySelector('p');
    // ✅ Ab UI ke hisaab se sahi expect karega
    expect(messageElement.textContent).toContain('Message from Child: Hi from Child!');
  });
});
