import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { StudentService } from '../../../service/student-service';
import { StudentDetails } from '../../../models/student-details';
import { HostelInfo } from '../../../models/hostel-info';
import { LibraryInfo } from '../../../models/library-info';
import { EducationInfo } from '../../../models/education-info';
import { HostelService } from '../../../service/hostel-service';
import { LibraryService } from '../../../service/library-service';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-update-student-details',
  templateUrl: './update-student-details.component.html',
  styleUrls: ['./update-student-details.component.scss']
})
export class UpdateStudentDetailsComponent implements OnInit {
  form!: FormGroup;
  studentDetail?: StudentDetails;
  hostels: HostelInfo[] = [];
  libraries: LibraryInfo[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private hostelService: HostelService,
    private libraryService: LibraryService
  ) 
  {
    // Initialize form BEFORE template renders
    this.form = this.fb.group({
      firstName: [''],
      lastName: [''],
      gender: [''],
      dateOfBirth: [''],
      email: [''],
      bloodGroup: [''],
      cellNumber: [''],
      guardian: this.fb.group({
        firstName: [''],
        lastName: [''],
        relationship: [''],
        email: [''],
        cellNumber: ['']
      }),
      educations: this.fb.array([]),
      hostel: [null],
      libraries: [[]]
    });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
  combineLatest([
    this.studentService.GetStudentById(id),
    this.hostelService.getAll(),
    this.libraryService.getAll()
  ]).subscribe(([studentDetail, hostels, libraries]) => {
    this.studentDetail = studentDetail;
    this.hostels = hostels;
    this.libraries = libraries;
    this.buildForm(studentDetail);    
  });

  }
  buildForm(studentDetail: StudentDetails) {
  this.form = this.fb.group({
    id: [studentDetail?.id ?? 0],
    firstName: [studentDetail.firstName],
    lastName: [studentDetail.lastName],
    gender: [studentDetail.gender],
    dateOfBirth: [new Date(studentDetail.dateOfBirth)?.toISOString().split('T')[0]],
    email: [studentDetail.email, [Validators.email]],
    bloodGroup: [studentDetail.bloodGroup],
    cellNumber: [studentDetail.cellNumber],
    guardian: this.fb.group({
      id: [studentDetail.guardian?.id ?? 0],
      firstName: [studentDetail.guardian.firstName],
      lastName: [studentDetail.guardian.lastName],
      relationship: [studentDetail.guardian.relationship],
      email: [studentDetail.guardian.email, [Validators.email]],
      cellNumber: [studentDetail.guardian.cellNumber]
    }),
    educations: this.fb.array(
      studentDetail.educations.map(edu => this.createEducationGroup(edu))
    ),
    libraries: [[...studentDetail.libraries]],
    hostel: [studentDetail.hostel]
  });
}

  // Compare functions for select controls
  compareHostels(a: HostelInfo, b: HostelInfo): boolean {
    return a && b && a.id === b.id;
  }
  compareLibraries(a: LibraryInfo, b: LibraryInfo): boolean {
    return a && b && a.id === b.id;
  }

  // Load data
  fetchHostelsAndLibraries() {
    this.hostelService.getAll().subscribe(data => (this.hostels = data));
    this.libraryService.getAll().subscribe(data => (this.libraries = data));
  }

  // Education controls
  get educations(): FormArray {
    return this.form.get('educations') as FormArray;
  }

  createEducationGroup(edu?: EducationInfo): FormGroup {
    return this.fb.group({  
      id: [edu?.id ?? 0],
      degreeName: [edu?.degreeName ?? '', Validators.required],
      startingYear: [edu?.startingYear ?? '', Validators.required],
      endingYear: [edu?.endingYear ?? null],
      institute: [edu?.institute ?? '', Validators.required],
      resultPercentage: [edu?.resultPercentage ?? '', Validators.required],
      ongoing: [edu?.ongoing ?? false]
    });
  }

  addEducation() {
    this.educations.push(this.createEducationGroup());
  }

  removeEducation(index: number) {
    this.educations.removeAt(index);
  }
  // Submit handler
  onSubmit() {
    if (this.form.valid) {
      const updated = this.form.getRawValue();

      this.studentService.UpdateStudentDetails(updated).subscribe({
        next: () => 
          {
            console.log('Student details updated successfully')
            this.router.navigate(['/students']);
          },
        error: err => 
          {
            console.error('Update failed', err)
          }
      });
    }
  }
  // Helper method to format date to yyyy-MM-dd
  private formatDate(date: string | Date): string {
    if (!date) return '';
    
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  }
}
