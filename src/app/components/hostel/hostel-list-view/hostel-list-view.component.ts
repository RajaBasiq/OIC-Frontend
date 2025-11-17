import { Component, OnInit } from '@angular/core';
import { HostelInfo } from '../../../models/hostel-info';
import { LibraryService } from '../../../service/library-service';
import { HostelService } from '../../../service/hostel-service';

@Component({
  selector: 'app-hostel-list-view',
  templateUrl: './hostel-list-view.component.html',
  styleUrl: './hostel-list-view.component.scss'
})
export class HostelListViewComponent implements OnInit{
data: HostelInfo[] = [];
  constructor(
    private hostelService: HostelService
  ) {
  }
  ngOnInit() {
    this.loadHostels();
  }
  loadHostels() {
    this.hostelService.getAll().subscribe(data => {
      this.data = data;
    });
  }
}
