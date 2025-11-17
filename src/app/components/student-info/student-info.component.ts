import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentInfo } from '../../models/student-info';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';
import { StudentService } from '../../service/student-service';
import { bloodGroupValidator } from '../../validator/blood-group.validator';
import { genderValidator } from '../../validator/gender.validator';

@Component({
  selector: 'app-student-info',
  templateUrl: './student-info.component.html',
  styleUrl: './student-info.component.scss'
})
export class StudentInfoComponent implements OnInit, OnboardingWorkflow {
  @Output() formSubmitted = new EventEmitter<StudentInfo>();
  studentForm : FormGroup;
  student : StudentInfo;
  
  constructor(private fb: FormBuilder, private studentService: StudentService) 
  {
    this.studentForm = this.fb.group({});
    this.student = {} as StudentInfo;
  }
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding {
    model.student = this.student;
    return model;
  }
  ngOnInit(): void {
    this.createForm();
  }
  createForm(): void {
    this.studentForm = this.fb.group({
      id: [null],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      gender: ['', [Validators.required,genderValidator]],
      dateOfBirth: [null, Validators.required],
      email: ['', [Validators.required, Validators.email]],
      bloodGroup: ['', [Validators.required, bloodGroupValidator]],
      cellNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }
    validateAndContinue() :boolean{
    if (this.studentForm.valid) {
      this.student = this.studentForm.value;
      console.log('Form is valid and submitted:', this.student);
      this.formSubmitted.emit(this.student);
      return true;
    } else {
      // Mark all controls as touched to show validation messages
      this.studentForm.markAllAsTouched();
      console.log('Form is invalid.');
      return false;
    }
  }
}
