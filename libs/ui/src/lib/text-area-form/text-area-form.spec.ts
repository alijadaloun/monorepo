import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextAreaForm } from './text-area-form';

describe('TextAreaForm', () => {
  let component: TextAreaForm;
  let fixture: ComponentFixture<TextAreaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextAreaForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextAreaForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
