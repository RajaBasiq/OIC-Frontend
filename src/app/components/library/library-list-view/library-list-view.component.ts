import { Component, OnInit } from '@angular/core';
import { LibraryInfo } from '../../../models/library-info';
import { LibraryService } from '../../../service/library-service';

@Component({
  selector: 'app-library-list-view',
  templateUrl: './library-list-view.component.html',
  styleUrl: './library-list-view.component.scss'
})
export class LibraryListViewComponent implements OnInit {
data: LibraryInfo[] = [];
  constructor(
    private libraryService: LibraryService
  ) {
  }
  ngOnInit() {
    this.loadLibraries();
  }
  loadLibraries() {
    this.libraryService.getAll().subscribe(data => {
      this.data = data;
    });
  }

}
