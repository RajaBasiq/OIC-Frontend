import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-view',
  templateUrl: './list-view.component.html',
  styleUrls: ['./list-view.component.scss']
})
export class ListViewComponent {
  @Input() data: any[] = [];
  @Input() url = '';           // Base URL for hyperlink
  @Input() linkColumn = 'id';  // Column which should turn into a hyperlink

  objectKeys(obj: any): string[] {
    return obj ? Object.keys(obj) : [];
  }

  getLink(id: any): string {
    return `${this.url}/${id}`;
  }
}