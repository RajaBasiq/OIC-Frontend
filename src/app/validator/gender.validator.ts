import { AbstractControl, ValidationErrors } from '@angular/forms';

export function genderValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value?.trim().toLowerCase();
  const validGenders = ['male', 'female'];
  if (!value || validGenders.includes(value)) {
    return null;
  }
  return { invalidGender: true };
}