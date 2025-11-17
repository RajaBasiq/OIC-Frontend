import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryListViewComponent } from './library-list-view.component';

describe('LibraryListViewComponent', () => {
  let component: LibraryListViewComponent;
  let fixture: ComponentFixture<LibraryListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LibraryListViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
