import { Component, OnInit, Output, EventEmitter, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { EducationInfo } from '../../models/education-info'; // Assuming the model is accessible here
import { ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';

@Component({
  selector: 'app-education-info',
  templateUrl: './education-info.component.html',
  styleUrl: './education-info.component.scss'
})
export class EducationInfoComponent implements OnInit,OnboardingWorkflow {
  
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding {
    model.educations = this.educationForm.value.educations;
    return model;
  }
  // Use inject for FormBuilder in standalone component style
  private fb = inject(FormBuilder);
  
  // Event emitter for outputting the list of education records
  @Output() formSubmitted = new EventEmitter<EducationInfo[]>();

  // Main form group
  educationForm!: FormGroup;

  ngOnInit(): void {
    this.educationForm = this.fb.group({
      // The core of the component: a FormArray to hold multiple education entries
      educations: this.fb.array([]) 
    });

    // Initialize with one empty education record on load
    this.addEducation();
  }

  // Helper getter to easily access the FormArray
  get educations(): FormArray {
    return this.educationForm.get('educations') as FormArray;
  }

  /**
   * Creates a new FormGroup for a single EducationInfo record with validation.
   */
  createEducationGroup(): FormGroup {
    return this.fb.group({
      id: [0], // Default ID
      degreeName: ['', Validators.required],
      startingYear: [new Date().getFullYear(), [Validators.required, Validators.min(1980), Validators.max(new Date().getFullYear())]],
      ongoing: [false],
      institute: ['', Validators.required],
      resultPercentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      // Ending year is conditionally required
      endingYear: [null as number | null, Validators.required]
    });
  }

  /**
   * Adds a new education entry to the FormArray.
   */
  addEducation(): void {
    this.educations.push(this.createEducationGroup());
  }

  /**
   * Removes an education entry from the FormArray at a specific index.
   * @param index The index of the education record to remove.
   */
  removeEducation(index: number): void {
    this.educations.removeAt(index);
  }

  /**
   * Logic to validate the entire form array and emit the results.
   */
  validateAndContinue(): boolean {
    // Manually run validation logic that depends on 'ongoing' status
    this.educations.controls.forEach(control => {
      const ongoingControl = control.get('ongoing');
      const endingYearControl = control.get('endingYear');
      
      if (ongoingControl && endingYearControl) {
        if (ongoingControl.value === true) {
          // If ongoing, disable endingYear control and clear validators
          endingYearControl.clearValidators();
          endingYearControl.disable();
          endingYearControl.setValue(null); // Clear value for clean DTO
        } else {
          // If not ongoing, enable endingYear control and apply required validator
          endingYearControl.enable();
          endingYearControl.setValidators(Validators.required);
        }
        endingYearControl.updateValueAndValidity();
      }
    });

    if (this.educationForm.valid) {
      // Cast the value to the expected model type and emit it
      const educationRecords: EducationInfo[] = this.educationForm.value.educations;
      this.formSubmitted.emit(educationRecords);
      // NOTE: Using alert() here, will replace with custom UI if needed later.
      //alert('Education Records Saved:\n' + JSON.stringify(educationRecords, null, 2));
      return true;
    }
     else {
      // Mark all controls as touched to display errors
      this.educationForm.markAllAsTouched();
      // NOTE: Using alert() here, will replace with custom UI if needed later.
      alert('Please fill out all required fields.');
      return false;
    }
    return true;
  }
}