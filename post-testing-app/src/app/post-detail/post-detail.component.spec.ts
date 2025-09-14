import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostDetailComponent } from './post-detail.component';
import { By } from '@angular/platform-browser';

describe('PostDetailComponent', () => {
  let component: PostDetailComponent;
  let fixture: ComponentFixture<PostDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ PostDetailComponent ]   // ✅ declarations ki jagah imports
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDetailComponent);
    component = fixture.componentInstance;
  });

  it('should render post title using nativeElement', () => {
    component.postTitle = 'Hello World';
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Hello World');
  });

  it('should render post title using debugElement', () => {
    component.postTitle = 'Angular Testing';
    fixture.detectChanges();

    const debugEl = fixture.debugElement.query(By.css('h2'));
    expect(debugEl.nativeElement.textContent).toContain('Angular Testing');
  });
});
