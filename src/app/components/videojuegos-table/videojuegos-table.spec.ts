import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideojuegosTable } from './videojuegos-table';

describe('VideojuegosTable', () => {
  let component: VideojuegosTable;
  let fixture: ComponentFixture<VideojuegosTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideojuegosTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideojuegosTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
