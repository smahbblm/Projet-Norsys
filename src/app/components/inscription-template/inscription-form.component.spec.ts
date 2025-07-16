import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscriptionTemplateComponent } from './inscription-template.component';

describe('InscriptionTemplateComponent', () => {
  let component: InscriptionTemplateComponent;
  let fixture: ComponentFixture<InscriptionTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InscriptionTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
