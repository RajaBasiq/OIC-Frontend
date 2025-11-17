import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { LibraryInfo } from '../../models/library-info';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';
import { LibraryService } from '../../service/library-service';

@Component({
  selector: 'app-library-info',
  templateUrl: './library-info.component.html',
  styleUrl: './library-info.component.scss'
})
export class LibraryInfoComponent implements OnboardingWorkflow{
libraries: LibraryInfo[] = [];
  selectedLibraries: number[] = [];

  @Output() librariesSelected = new EventEmitter<LibraryInfo[]>();

  constructor(private libraryService: LibraryService) {}
  validateAndContinue(): boolean {
    return true;
  }
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding {
    this.selectedLibraries = this.selectedLibraries ?? [];
    model.libraries = this.libraries.filter(lib => this.selectedLibraries.includes(lib.id));
    return model;
  }

  ngOnInit(): void {
    // Simulate an API call to get library data
    this.getLibraryList();
  }
  getLibraryList() {
    this.libraryService.getAll().subscribe(data => {
      this.libraries = data;
    });
  }

  selectLibrary(library: LibraryInfo): void {
    const index = this.selectedLibraries.indexOf(library.id);
    if (index > -1) {
      // Library is already selected, so unselect it
      this.selectedLibraries.splice(index, 1);
    } else {
      // Library is not selected, so select it
      this.selectedLibraries.push(library.id);
    }
    this.emitSelection();
  }

  emitSelection(): void {
    const selected = this.libraries.filter(lib => this.selectedLibraries.includes(lib.id));
    this.librariesSelected.emit(selected);
  }

  skipSelection(): void {
    this.selectedLibraries = [];
    this.emitSelection();
  }
}
