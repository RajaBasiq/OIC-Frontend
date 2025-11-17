import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { HostelInfo } from '../../models/hostel-info';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';
import { HostelService } from '../../service/hostel-service';
@Component({
  selector: 'app-hostel-info',
  templateUrl: './hostel-info.component.html',
  styleUrl: './hostel-info.component.scss'
})
export class HostelInfoComponent implements OnboardingWorkflow {
hostels: HostelInfo[] = [];
  selectedHostel: HostelInfo;

  @Output() hostelSelected = new EventEmitter<HostelInfo | null>();

  constructor(private hostelService: HostelService) {
    this.selectedHostel = {} as HostelInfo;
   }
  validateAndContinue(): boolean {
    return true;
  }
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding {
    model.hostel = this.selectedHostel;
    return model;
  }

  ngOnInit(): void {
    // Simulate an API call to get hostel data
    this.getHostelList();
  }
    getHostelList() {
    this.hostelService.getAll().subscribe(data => {
      this.hostels = data;
    });
  }

  selectHostel(hostel: HostelInfo): void {
    // Set the selected hostel. If the same hostel is clicked again, it deselects it.
    this.selectedHostel = this.selectedHostel?.id === hostel.id ? {} as HostelInfo : hostel;
    this.emitSelection();
  }

  emitSelection(): void {
    // Emit the selected hostel or null if skipped
    this.hostelSelected.emit(this.selectedHostel);
  }

  skipSelection(): void {
    this.selectedHostel = {} as HostelInfo;
    this.emitSelection();
  }
}
