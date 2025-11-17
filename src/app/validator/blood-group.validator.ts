import { AbstractControl, ValidationErrors } from '@angular/forms';

export function bloodGroupValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value?.trim().toUpperCase();
  const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  if (!value || validBloodGroups.includes(value)) {
    return null;
  }
  return { invalidBloodGroup: true };
}