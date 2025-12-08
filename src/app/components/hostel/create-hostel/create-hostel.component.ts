import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HostelService } from '../../../service/hostel-service';
import { HostelInfo } from '../../../models/hostel-info';
import { ActivatedRoute,Router } from '@angular/router';
import { MESSAGE_PRIORITY } from '../../../constants/constant';

@Component({
  selector: 'app-create-hostel',
  templateUrl: './create-hostel.component.html',
  styleUrls: ['./create-hostel.component.scss']
})
export class CreateHostelComponent implements OnInit {
  hostelForm: FormGroup;
  message = '';
  priority :any = '';
  submitting: boolean = false;
  loading: boolean = false;
  hostelId: string | null = null;
  buttonText:string="Create Hostel";
  loadingText:string="Creating..."

  constructor(
    private fb: FormBuilder,
    private hostelService: HostelService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.hostelForm = this.fb.group({
      name: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10,15}$')]],
      wardenName: ['', Validators.required],
      capacity: [null, [Validators.required, Validators.min(1)]],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Get ID param if present
    this.hostelId = this.route.snapshot.paramMap.get('id');
    if (this.hostelId) {
      this.loading = true;
      this.buttonText="Update Hostel";
      this.loadingText="Updating...";
      this.hostelService.getById(+this.hostelId).subscribe({
        next: (data: HostelInfo) => {
          this.hostelForm.patchValue(data);
          this.loading = false;
        },
        error: () => {
          this.message = 'Failed to load hostel data.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.loading = false;
        }
      });
    }
  }

  onSubmit() {
    this.submitting = true;
    if (this.hostelForm.invalid) {
      this.message = 'Validation failed';
      this.priority = MESSAGE_PRIORITY.ERROR;
      this.submitting = false;
      return;
    }

    const hostel: HostelInfo = this.hostelForm.value;

    if (this.hostelId) {
      // Edit scenario
      hostel.id = +this.hostelId;
      this.hostelService.update(hostel).subscribe({
        next: () => {
          this.message = 'Hostel updated successfully!';
          this.priority = MESSAGE_PRIORITY.SUCCESS;
          this.submitting = false;
          this.router.navigate(['/hostels']);
        },
        error: () => {
          this.message = 'Failed to update hostel. Please try again.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.submitting = false;
        }
      });
    } else {
      // Create scenario
      this.hostelService.create(hostel).subscribe({
        next: () => {
          this.message = 'Hostel created successfully!';
          this.priority = MESSAGE_PRIORITY.SUCCESS;
          this.hostelForm.reset();
          this.submitting = false;
          this.router.navigate(['/hostels']);
        },
        error: () => {
          this.message = 'Failed to create hostel. Please try again.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.submitting = false;
        }
      });
    }
  }
}