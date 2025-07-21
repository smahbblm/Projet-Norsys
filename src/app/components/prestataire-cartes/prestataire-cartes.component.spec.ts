import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestataireCartesComponent } from './prestataire-cartes.component';

describe('PrestataireCartesComponent', () => {
  let component: PrestataireCartesComponent;
  let fixture: ComponentFixture<PrestataireCartesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestataireCartesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestataireCartesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
