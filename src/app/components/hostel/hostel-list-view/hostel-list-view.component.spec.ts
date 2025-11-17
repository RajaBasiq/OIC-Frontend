import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HostelListViewComponent } from './hostel-list-view.component';

describe('HostelListViewComponent', () => {
  let component: HostelListViewComponent;
  let fixture: ComponentFixture<HostelListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HostelListViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HostelListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
