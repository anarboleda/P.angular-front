import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioClinica } from './formulario-clinica';

describe('FormularioClinica', () => {
  let component: FormularioClinica;
  let fixture: ComponentFixture<FormularioClinica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioClinica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioClinica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
