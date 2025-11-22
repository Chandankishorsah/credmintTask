import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionPromosComponent } from './section-promos.component';

describe('SectionPromosComponent', () => {
  let component: SectionPromosComponent;
  let fixture: ComponentFixture<SectionPromosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionPromosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionPromosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
