import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaClinicas } from './lista-clinicas';

describe('ListaClinicas', () => {
  let component: ListaClinicas;
  let fixture: ComponentFixture<ListaClinicas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaClinicas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaClinicas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
