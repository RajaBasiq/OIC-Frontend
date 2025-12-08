import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibraryService } from '../../../service/library-service';
import { LibraryInfo } from '../../../models/library-info';
import { MESSAGE_PRIORITY } from '../../../constants/constant';
import { ActivatedRoute,Router } from '@angular/router';

@Component({
  selector: 'app-create-library',
  templateUrl: './create-library.component.html',
  styleUrls: ['./create-library.component.scss']
})
export class CreateLibraryComponent implements OnInit {
  libraryForm: FormGroup;
  message = '';
  priority: any = '';
  loader = false;
  isEdit = false;
  libraryId: string | null = null;
  buttonText:string="Create Library";
  loadingText:string="Creating..."
  submitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    private libraryService: LibraryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.libraryForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      librarianName: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Check if the route contains an ID
    this.libraryId = this.route.snapshot.paramMap.get('id');
    if (this.libraryId) {
      this.isEdit = true;
      this.loader = true;
      this.buttonText="Update Library";
      this.loadingText="Updating...";
      this.libraryService.getById(+this.libraryId).subscribe({
        next: (data: LibraryInfo) => {
          this.libraryForm.patchValue(data);
          this.loader = false;
        },
        error: (err) => {
          this.message = 'Failed to fetch library details.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.loader = false;
        }
      });
    }
  }

  onSubmit() {
    this.submitting = true;
    if (this.libraryForm.invalid) {
      this.message = 'Validation failed';
      this.priority = MESSAGE_PRIORITY.ERROR;
      this.submitting = false;
      return;
    }

    const library: LibraryInfo = this.libraryForm.value;

    this.loader = true;
    if (this.isEdit && this.libraryId) {
      // Edit scenario
      library.id = +this.libraryId;
      this.libraryService.update(library).subscribe({
        next: () => {
          this.message = 'Library updated successfully!';
          this.priority = MESSAGE_PRIORITY.SUCCESS;
          this.loader = false;
          this.submitting = false;
          this.router.navigate(['/libraries']);
        },
        error: () => {
          this.message = 'Failed to update library. Please try again.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.loader = false;
          this.submitting = false;
        }
      });
    } else {
      // Create scenario
      this.libraryService.create(library).subscribe({
        next: () => {
          this.message = 'Library created successfully!';
          this.priority = MESSAGE_PRIORITY.SUCCESS;
          this.libraryForm.reset();
          this.loader = false;
          this.submitting = false;
          this.router.navigate(['/libraries']);

        },
        error: () => {
          this.message = 'Failed to create library. Please try again.';
          this.priority = MESSAGE_PRIORITY.ERROR;
          this.loader = false;
          this.submitting = false;
        }
      });
    }
  }
}