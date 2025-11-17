import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GuardianInfo } from '../../models/guardian-info';
import { OnboardingWorkflow } from '../../interfaces/onboarding-workflow';
import { StudentOnboarding } from '../../models/student-onboarding';

@Component({
  selector: 'app-guardian-info',
  templateUrl: './guardian-info.component.html',
  styleUrl: './guardian-info.component.scss'
})
export class GuardianInfoComponent implements OnboardingWorkflow {
guardianForm!: FormGroup;
  @Output() formSubmitted = new EventEmitter<GuardianInfo>();

  constructor(private fb: FormBuilder) {}
  MapToModel(model: StudentOnboarding, localModel: any): StudentOnboarding {
    model.guardian = this.guardianForm.value;
    return model;
  }

  ngOnInit(): void {
    this.createForm();
  }

  createForm(): void {
    this.guardianForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      relationship: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cellNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  validateAndContinue(): boolean {
    if (this.guardianForm.valid) {
      this.formSubmitted.emit(this.guardianForm.value);
      return true;
    } else {
      this.guardianForm.markAllAsTouched();
      return false;
    }
  }
}
