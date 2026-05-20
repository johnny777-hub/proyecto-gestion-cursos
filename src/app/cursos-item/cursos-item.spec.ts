import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CursosItem } from './cursos-item';

describe('CursosItem', () => {
  let component: CursosItem;
  let fixture: ComponentFixture<CursosItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CursosItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CursosItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
