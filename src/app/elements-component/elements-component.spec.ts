import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElementsComponent } from './elements-component';

describe('ElementsComponent', () => {
  let component: ElementsComponent;
  let fixture: ComponentFixture<ElementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ElementsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
