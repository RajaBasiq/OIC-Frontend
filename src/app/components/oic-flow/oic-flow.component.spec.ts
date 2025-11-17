import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OICFlowComponent } from './oic-flow.component';

describe('OICFlowComponent', () => {
  let component: OICFlowComponent;
  let fixture: ComponentFixture<OICFlowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OICFlowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OICFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
